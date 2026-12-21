import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const village = await prisma.village.create({
    data: {
      nameEn: String(body.nameEn || ""),
      nameMr: String(body.nameMr || ""),
      grampanchayatEn: String(body.grampanchayatEn || body.nameEn || ""),
      grampanchayatMr: String(body.grampanchayatMr || body.nameMr || ""),
      population: body.population ? Number(body.population) : null,
      pinCode: body.pinCode ? String(body.pinCode) : null,
      isKeyVillage: Boolean(body.isKeyVillage ?? true),
      circleId: String(body.circleId || "")
    }
  });
  return NextResponse.json({ village }, { status: 201 });
}
