import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const circle = req.nextUrl.searchParams.get("circle");
  const category = req.nextUrl.searchParams.get("category");
  const status = req.nextUrl.searchParams.get("status");

  const where: Record<string, unknown> = {};
  if (circle && circle !== "ALL") where.circleName = circle;
  if (category && category !== "ALL") where.category = category;
  if (status && status !== "ALL") where.status = status;

  const works = await prisma.developmentWork.findMany({
    where,
    include: {
      representative: {
        select: { nameEn: true, nameMr: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ works });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const work = await prisma.developmentWork.create({
      data: {
        titleEn: String(body.titleEn || ""),
        titleMr: String(body.titleMr || ""),
        villageEn: String(body.villageEn || ""),
        villageMr: String(body.villageMr || ""),
        circleName: String(body.circleName || "Akole"),
        category: String(body.category || "ROADS_BRIDGES"),
        status: String(body.status || "SANCTIONED"),
        budgetEn: String(body.budgetEn || "₹ 1.00 Cr"),
        budgetMr: String(body.budgetMr || "₹ १.०० कोटी"),
        descriptionEn: String(body.descriptionEn || ""),
        descriptionMr: String(body.descriptionMr || ""),
        progressPercent: Number(body.progressPercent) || 0,
        sanctionedYear: String(body.sanctionedYear || "2025-26"),
        representativeId: body.representativeId || null
      }
    });
    return NextResponse.json({ work }, { status: 201 });
  } catch (err) {
    console.error("Create work error:", err);
    return NextResponse.json({ error: "Failed to create work" }, { status: 400 });
  }
}
