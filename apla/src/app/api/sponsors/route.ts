import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const includeAll = req.nextUrl.searchParams.get("all") === "true";
  const sponsors = await prisma.sponsor.findMany({
    where: includeAll ? {} : { isActive: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }]
  });
  return NextResponse.json({ sponsors });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const sponsor = await prisma.sponsor.create({
    data: {
      nameEn: String(body.nameEn || ""),
      nameMr: String(body.nameMr || ""),
      taglineEn: String(body.taglineEn || ""),
      taglineMr: String(body.taglineMr || ""),
      tier: String(body.tier || "ASSOCIATE"),
      logoUrl: body.logoUrl ? String(body.logoUrl) : null,
      websiteUrl: body.websiteUrl ? String(body.websiteUrl) : null,
      contactPhone: body.contactPhone ? String(body.contactPhone) : null,
      displayOrder: Number(body.displayOrder) || 10,
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true
    }
  });
  return NextResponse.json({ sponsor }, { status: 201 });
}
