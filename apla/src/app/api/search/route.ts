import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() || "";
  if (!q) {
    return NextResponse.json({ places: [], villages: [], services: [] });
  }

  const lower = q.toLowerCase();

  const [allPlaces, allVillages, allServices] = await Promise.all([
    prisma.place.findMany({
      select: { id: true, slug: true, nameEn: true, nameMr: true, category: true }
    }),
    prisma.village.findMany({
      include: { circle: { select: { nameEn: true, nameMr: true } } }
    }),
    prisma.citizenService.findMany({
      select: { id: true, slug: true, titleEn: true, titleMr: true }
    })
  ]);

  const places = allPlaces
    .filter(
      (p) =>
        p.nameEn.toLowerCase().includes(lower) || p.nameMr.includes(q)
    )
    .slice(0, 5);

  const villages = allVillages
    .filter(
      (v) =>
        v.nameEn.toLowerCase().includes(lower) ||
        v.nameMr.includes(q) ||
        v.circle.nameEn.toLowerCase().includes(lower) ||
        v.circle.nameMr.includes(q)
    )
    .slice(0, 5);

  const services = allServices
    .filter(
      (s) =>
        s.titleEn.toLowerCase().includes(lower) || s.titleMr.includes(q)
    )
    .slice(0, 5);

  return NextResponse.json({ places, villages, services });
}
