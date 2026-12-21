import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const place = await prisma.place.findFirst({
    where: { OR: [{ id: params.id }, { slug: params.id }] }
  });
  if (!place) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ place });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const place = await prisma.place.update({
      where: { id: params.id },
      data: {
        nameEn: body.nameEn,
        nameMr: body.nameMr,
        category: body.category,
        shortDescEn: body.shortDescEn,
        shortDescMr: body.shortDescMr,
        historyEn: body.historyEn,
        historyMr: body.historyMr,
        elevation: body.elevation,
        distanceAkole: body.distanceAkole,
        distancePune: body.distancePune,
        distanceMumbai: body.distanceMumbai,
        bestSeasonEn: body.bestSeasonEn,
        bestSeasonMr: body.bestSeasonMr,
        difficulty: body.difficulty,
        latitude: body.latitude !== undefined ? Number(body.latitude) : undefined,
        longitude: body.longitude !== undefined ? Number(body.longitude) : undefined,
        imageUrl: body.imageUrl,
        featured: body.featured !== undefined ? Boolean(body.featured) : undefined
      }
    });
    return NextResponse.json({ place });
  } catch (err) {
    console.error("Update place error:", err);
    return NextResponse.json({ error: "Failed to update place" }, { status: 400 });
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
  await prisma.place.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
