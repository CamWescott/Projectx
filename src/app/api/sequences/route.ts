import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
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

    const sequences = await prisma.sequence.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    const parsed = sequences.map((seq) => ({
      id: seq.id,
      prospectName: seq.prospectName,
      prospectUrl: seq.prospectUrl,
      emails: JSON.parse(seq.emails),
      subjectLines: JSON.parse(seq.subjectLines),
      createdAt: seq.createdAt,
    }));

    return NextResponse.json({
      sequences: parsed,
      usage: {
        used: user.sequencesUsed,
        limit: user.sequencesLimit,
        plan: user.plan,
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch sequences" }, { status: 500 });
  }
}
