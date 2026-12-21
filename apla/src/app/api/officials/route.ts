import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function GET() {
  const officials = await prisma.tahsilOfficial.findMany({
    orderBy: { displayOrder: "asc" }
  });
  return NextResponse.json({ officials });
}

export async function POST(req: NextRequest) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const official = await prisma.tahsilOfficial.create({
      data: {
        nameEn: String(body.nameEn || ""),
        nameMr: String(body.nameMr || ""),
        postEn: String(body.postEn || ""),
        postMr: String(body.postMr || ""),
        departmentEn: String(body.departmentEn || ""),
        departmentMr: String(body.departmentMr || ""),
        officeAddressEn: String(body.officeAddressEn || "Tahsil Office, Akole"),
        officeAddressMr: String(body.officeAddressMr || "तहसील कार्यालय, अकोले"),
        phone: String(body.phone || ""),
        email: body.email ? String(body.email) : null,
        displayOrder: Number(body.displayOrder) || 10
      }
    });
    return NextResponse.json({ official }, { status: 201 });
  } catch (err) {
    console.error("Create official error:", err);
    return NextResponse.json({ error: "Failed to create official" }, { status: 400 });
  }
}
