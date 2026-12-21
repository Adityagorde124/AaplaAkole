import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET() {
  const representatives = await prisma.representative.findMany({
    orderBy: { displayOrder: "asc" }
  });
  return NextResponse.json({ representatives });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const rep = await prisma.representative.create({
      data: {
        nameEn: String(body.nameEn || ""),
        nameMr: String(body.nameMr || ""),
        designationEn: String(body.designationEn || ""),
        designationMr: String(body.designationMr || ""),
        constituencyEn: String(body.constituencyEn || "216 Akole (ST)"),
        constituencyMr: String(body.constituencyMr || "२१६ अकोले (अ.ज.)"),
        partyOrBodyEn: String(body.partyOrBodyEn || ""),
        partyOrBodyMr: String(body.partyOrBodyMr || ""),
        bioEn: String(body.bioEn || ""),
        bioMr: String(body.bioMr || ""),
        visionEn: body.visionEn ? String(body.visionEn) : null,
        visionMr: body.visionMr ? String(body.visionMr) : null,
        photoUrl: String(
          body.photoUrl ||
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
        ),
        phone: body.phone ? String(body.phone) : null,
        email: body.email ? String(body.email) : null,
        isMla: Boolean(body.isMla),
        displayOrder: Number(body.displayOrder) || 10
      }
    });
    return NextResponse.json({ representative: rep }, { status: 201 });
  } catch (err) {
    console.error("Create representative error:", err);
    return NextResponse.json({ error: "Failed to create representative" }, { status: 400 });
  }
}
