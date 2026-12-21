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
    const college = await prisma.college.update({
      where: { id: params.id },
      data: {
        nameEn: body.nameEn,
        nameMr: body.nameMr,
        locationEn: body.locationEn,
        locationMr: body.locationMr,
        category: body.category,
        affiliationEn: body.affiliationEn,
        affiliationMr: body.affiliationMr,
        coursesOffered: body.coursesOffered,
        establishedYear:
          body.establishedYear !== undefined
            ? Number(body.establishedYear)
            : undefined,
        websiteUrl: body.websiteUrl,
        isFeatured:
          body.isFeatured !== undefined ? Boolean(body.isFeatured) : undefined
      }
    });
    return NextResponse.json({ college });
  } catch (err) {
    console.error("Update college error:", err);
    return NextResponse.json(
      { error: "Failed to update college" },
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
  await prisma.college.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
