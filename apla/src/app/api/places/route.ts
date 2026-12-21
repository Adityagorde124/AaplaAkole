import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const featured = req.nextUrl.searchParams.get("featured");

  const where: Record<string, unknown> = {};
  if (category && category !== "ALL") {
    if (category === "ANCIENT_TEMPLES" || category === "ANCIENT_TEMPLE") {
      where.category = { in: ["ANCIENT_TEMPLE", "ANCIENT_TEMPLES"] };
    } else {
      where.category = category;
    }
  }
  if (featured === "true") where.featured = true;

  const places = await prisma.place.findMany({
    where,
    orderBy: [{ featured: "desc" }, { createdAt: "asc" }]
  });
  return NextResponse.json({ places });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const slug =
      String(body.slug || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-") ||
      `place-${Date.now()}`;

    const place = await prisma.place.create({
      data: {
        slug,
        nameEn: String(body.nameEn || ""),
        nameMr: String(body.nameMr || ""),
        category: String(body.category || "FORTS_PEAKS"),
        shortDescEn: String(body.shortDescEn || ""),
        shortDescMr: String(body.shortDescMr || ""),
        historyEn: String(body.historyEn || ""),
        historyMr: String(body.historyMr || ""),
        elevation: body.elevation ? String(body.elevation) : null,
        distanceAkole: String(body.distanceAkole || "20 km"),
        distancePune: String(body.distancePune || "165 km"),
        distanceMumbai: String(body.distanceMumbai || "170 km"),
        bestSeasonEn: String(body.bestSeasonEn || "Monsoon & Winter"),
        bestSeasonMr: String(body.bestSeasonMr || "पावसाळा व हिवाळा"),
        difficulty: body.difficulty ? String(body.difficulty) : "Easy",
        latitude: Number(body.latitude) || 19.54,
        longitude: Number(body.longitude) || 73.85,
        imageUrl: String(
          body.imageUrl ||
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"
        ),
        galleryUrls: String(body.galleryUrls || "[]"),
        featured: Boolean(body.featured),
        bookingUrl: body.bookingUrl ? String(body.bookingUrl) : null
      }
    });

    return NextResponse.json({ place }, { status: 201 });
  } catch (err) {
    console.error("Create place error:", err);
    return NextResponse.json({ error: "Failed to create place" }, { status: 400 });
  }
}
