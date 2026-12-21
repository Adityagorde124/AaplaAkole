import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET() {
  const circles = await prisma.revenueCircle.findMany({
    include: {
      villages: {
        orderBy: { nameEn: "asc" }
      }
    },
    orderBy: { code: "asc" }
  });
  return NextResponse.json({ circles });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const circle = await prisma.revenueCircle.create({
      data: {
        code: String(body.code || `AKL-${Date.now()}`),
        nameEn: String(body.nameEn || ""),
        nameMr: String(body.nameMr || ""),
        headquarterEn: String(body.headquarterEn || ""),
        headquarterMr: String(body.headquarterMr || ""),
        circleOfficerName: String(body.circleOfficerName || ""),
        circleOfficerPhone: String(body.circleOfficerPhone || ""),
        talathiContact: String(body.talathiContact || ""),
        totalVillages: Number(body.totalVillages) || 15,
        totalGrampanchayats: Number(body.totalGrampanchayats) || 12
      }
    });
    return NextResponse.json({ circle }, { status: 201 });
  } catch (err) {
    console.error("Create circle error:", err);
    return NextResponse.json({ error: "Failed to create circle" }, { status: 400 });
  }
}
