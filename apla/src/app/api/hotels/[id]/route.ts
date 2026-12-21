import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const hotel = await prisma.hotelResort.update({
      where: { id: params.id },
      data: {
        nameEn: body.nameEn,
        nameMr: body.nameMr,
        areaEn: body.areaEn,
        areaMr: body.areaMr,
        type: body.type,
        specialtyEn: body.specialtyEn,
        specialtyMr: body.specialtyMr,
        priceRange: body.priceRange,
        contactPhone: body.contactPhone,
        isSponsor:
          body.isSponsor !== undefined ? Boolean(body.isSponsor) : undefined,
        isFeatured:
          body.isFeatured !== undefined ? Boolean(body.isFeatured) : undefined
      }
    });
    return NextResponse.json({ hotel });
  } catch (err) {
    console.error("Update hotel error:", err);
    return NextResponse.json(
      { error: "Failed to update hotel/resort" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await prisma.hotelResort.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
