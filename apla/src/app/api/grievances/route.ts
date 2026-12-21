import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, requireStaff } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const ticketId = req.nextUrl.searchParams.get("ticketId")?.trim();

  if (ticketId) {
    const grievance = await prisma.grievance.findUnique({
      where: { ticketId: ticketId.toUpperCase() }
    });
    if (!grievance) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }
    return NextResponse.json({ grievance });
  }

  // Only staff or logged-in user can list grievances
  const staff = await requireStaff();
  if (staff) {
    const grievances = await prisma.grievance.findMany({
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ grievances });
  }

  const user = await getSession();
  if (user) {
    const grievances = await prisma.grievance.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ grievances });
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const citizenName = String(body.citizenName || "").trim();
    const mobile = String(body.mobile || "").trim();
    const circleName = String(body.circleName || "").trim();
    const villageName = body.villageName ? String(body.villageName).trim() : null;
    const category = String(body.category || "ROAD").trim();
    const description = String(body.description || "").trim();
    const imageUrl = body.imageUrl ? String(body.imageUrl).trim() : null;

    if (!citizenName || !mobile || !circleName || !description) {
      return NextResponse.json(
        { error: "Name, mobile, circle, and description are required." },
        { status: 400 }
      );
    }

    const session = await getSession();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `AKL-2026-${randomNum}`;

    const grievance = await prisma.grievance.create({
      data: {
        ticketId,
        citizenName,
        mobile,
        circleName,
        villageName,
        category,
        description,
        imageUrl,
        status: "SUBMITTED",
        userId: session?.id || null
      }
    });

    return NextResponse.json({ grievance }, { status: 201 });
  } catch (err) {
    console.error("Create grievance error:", err);
    return NextResponse.json(
      { error: "Failed to register grievance" },
      { status: 500 }
    );
  }
}
