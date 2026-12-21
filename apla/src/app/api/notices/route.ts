import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET() {
  const notices = await prisma.notice.findMany({
    orderBy: [{ isPinned: "desc" }, { isUrgent: "desc" }, { createdAt: "desc" }]
  });
  return NextResponse.json({ notices });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const notice = await prisma.notice.create({
    data: {
      titleEn: String(body.titleEn || ""),
      titleMr: String(body.titleMr || ""),
      contentEn: String(body.contentEn || ""),
      contentMr: String(body.contentMr || ""),
      category: String(body.category || "ADVISORY"),
      isUrgent: Boolean(body.isUrgent),
      isPinned: Boolean(body.isPinned),
      validUntil: body.validUntil ? String(body.validUntil) : null,
      linkUrl: body.linkUrl ? String(body.linkUrl) : null
    }
  });
  return NextResponse.json({ notice }, { status: 201 });
}
