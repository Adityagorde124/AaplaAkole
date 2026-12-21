import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const area = req.nextUrl.searchParams.get("area");
  const type = req.nextUrl.searchParams.get("type");

  const where: Record<string, unknown> = {};
  if (type && type !== "ALL") {
    where.type = type;
  }

  let hotels = await prisma.hotelResort.findMany({
    where,
    orderBy: [{ isSponsor: "desc" }, { isFeatured: "desc" }, { nameEn: "asc" }]
  });

  if (area && area !== "ALL") {
    const q = area.toLowerCase();
    hotels = hotels.filter(
      (h) =>
        h.areaEn.toLowerCase().includes(q) || h.areaMr.includes(area)
    );
  }

  return NextResponse.json({ hotels });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const hotel = await prisma.hotelResort.create({
      data: {
        nameEn: String(body.nameEn || ""),
        nameMr: String(body.nameMr || body.nameEn || ""),
        areaEn: String(body.areaEn || "Bhandardara / Shendi"),
        areaMr: String(body.areaMr || "भंडारदरा / शेंडी"),
        type: String(body.type || "RESORT_STAY"),
        specialtyEn: String(body.specialtyEn || ""),
        specialtyMr: String(body.specialtyMr || body.specialtyEn || ""),
        priceRange: String(body.priceRange || "₹₹"),
        contactPhone: String(body.contactPhone || ""),
        isSponsor: Boolean(body.isSponsor),
        isFeatured: Boolean(body.isFeatured)
      }
    });
    return NextResponse.json({ hotel }, { status: 201 });
  } catch (err) {
    console.error("Create hotel error:", err);
    return NextResponse.json(
      { error: "Failed to create hotel/resort" },
      { status: 400 }
    );
  }
}
