import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/account — export user data (GDPR data portability)
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { sequences: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const exportData = {
      account: {
        id: user.id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        sequencesUsed: user.sequencesUsed,
        sequencesLimit: user.sequencesLimit,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      sequences: user.sequences.map((seq) => ({
        id: seq.id,
        prospectName: seq.prospectName,
        prospectUrl: seq.prospectUrl,
        prospectInfo: JSON.parse(seq.prospectInfo),
        emails: JSON.parse(seq.emails),
        subjectLines: JSON.parse(seq.subjectLines),
        createdAt: seq.createdAt,
        updatedAt: seq.updatedAt,
      })),
      exportedAt: new Date().toISOString(),
    };

    return NextResponse.json(exportData, {
      headers: {
        "Content-Disposition": `attachment; filename="emailpilot-data-export-${user.id}.json"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to export data" }, { status: 500 });
  }
}

// DELETE /api/account — delete account and all data (GDPR right to erasure)
export async function DELETE() {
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

    // Cascade delete removes sequences automatically (onDelete: Cascade in schema)
    await prisma.user.delete({
      where: { id: user.id },
    });

    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete account" }, { status: 500 });
  }
}
