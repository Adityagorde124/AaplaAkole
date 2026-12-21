import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const services = await prisma.citizenService.findMany({
    orderBy: { displayOrder: "asc" }
  });
  return NextResponse.json({ services });
}
