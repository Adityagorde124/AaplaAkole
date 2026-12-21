import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET() {
  try {
    const issues = await prisma.newsletterIssue.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ issues });
  } catch (err) {
    console.error("Newsletter issues GET error:", err);
    return NextResponse.json({ issues: [] });
  }
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const titleEn = String(body.titleEn || "").trim();
    const titleMr = String(body.titleMr || "").trim();
    const issueLabelEn = String(body.issueLabelEn || "").trim();
    const issueLabelMr = String(body.issueLabelMr || "").trim();
    const summaryEn = String(body.summaryEn || "").trim();
    const summaryMr = String(body.summaryMr || "").trim();
    const coverImage = String(
      body.coverImage ||
        "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=80"
    ).trim();

    if (!titleEn || !titleMr || !issueLabelEn || !issueLabelMr || !summaryEn || !summaryMr) {
      return NextResponse.json(
        { error: "All bilingual title, issue label, and summary fields are required." },
        { status: 400 }
      );
    }

    const issue = await prisma.newsletterIssue.create({
      data: {
        titleEn,
        titleMr,
        issueLabelEn,
        issueLabelMr,
        summaryEn,
        summaryMr,
        coverImage,
        isPublished: true
      }
    });

    return NextResponse.json({ issue }, { status: 201 });
  } catch (err) {
    console.error("Newsletter issue POST error:", err);
    return NextResponse.json(
      { error: "Failed to publish newsletter issue." },
      { status: 500 }
    );
  }
}
