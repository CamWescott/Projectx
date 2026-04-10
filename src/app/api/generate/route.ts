import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { scrapeProspectInfo } from "@/lib/scraper";
import { generateEmailSequence } from "@/lib/ai";
import { GenerateRequest } from "@/types";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check usage limits
    if (user.sequencesUsed >= user.sequencesLimit) {
      return NextResponse.json(
        {
          error: "Sequence limit reached. Upgrade your plan for more sequences.",
          limitReached: true,
        },
        { status: 403 }
      );
    }

    const body: GenerateRequest = await request.json();

    if (!body.prospectUrl) {
      return NextResponse.json({ error: "Prospect URL is required" }, { status: 400 });
    }

    // Validate URL
    try {
      new URL(body.prospectUrl);
    } catch {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    // Scrape prospect info
    const prospectInfo = await scrapeProspectInfo(body.prospectUrl);

    // Generate email sequence with AI
    const sequence = await generateEmailSequence(prospectInfo, body);

    // Save to database
    const saved = await prisma.sequence.create({
      data: {
        userId: user.id,
        prospectName: prospectInfo.name,
        prospectUrl: body.prospectUrl,
        prospectInfo: JSON.stringify(prospectInfo),
        emails: JSON.stringify(sequence.emails),
        subjectLines: JSON.stringify(sequence.subjectLines),
      },
    });

    // Increment usage
    await prisma.user.update({
      where: { id: user.id },
      data: { sequencesUsed: { increment: 1 } },
    });

    return NextResponse.json({
      id: saved.id,
      ...sequence,
    });
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json({ error: "Failed to generate email sequence" }, { status: 500 });
  }
}
