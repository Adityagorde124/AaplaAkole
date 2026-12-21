import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const search = req.nextUrl.searchParams.get("search")?.trim() || "";

  const where: Record<string, unknown> = {};
  if (category && category !== "ALL") {
    where.category = category;
  }

  let colleges = await prisma.college.findMany({
    where,
    orderBy: [{ isFeatured: "desc" }, { establishedYear: "asc" }]
  });

  if (search) {
    const q = search.toLowerCase();
    colleges = colleges.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(q) ||
        c.nameMr.includes(search) ||
        c.coursesOffered.toLowerCase().includes(q) ||
        c.locationEn.toLowerCase().includes(q) ||
        c.locationMr.includes(search)
    );
  }

  return NextResponse.json({ colleges });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const college = await prisma.college.create({
      data: {
        nameEn: String(body.nameEn || ""),
        nameMr: String(body.nameMr || body.nameEn || ""),
        locationEn: String(body.locationEn || "Akole"),
        locationMr: String(body.locationMr || "अकोले"),
        category: String(body.category || "ARTS_COMMERCE_SCIENCE"),
        affiliationEn: String(body.affiliationEn || "SPPU Pune"),
        affiliationMr: String(body.affiliationMr || "पुणे विद्यापीठ"),
        coursesOffered: String(body.coursesOffered || ""),
        establishedYear: Number(body.establishedYear) || 2000,
        websiteUrl: body.websiteUrl ? String(body.websiteUrl) : null,
        isFeatured: Boolean(body.isFeatured)
      }
    });
    return NextResponse.json({ college }, { status: 201 });
  } catch (err) {
    console.error("Create college error:", err);
    return NextResponse.json(
      { error: "Failed to create college" },
      { status: 400 }
    );
  }
}
