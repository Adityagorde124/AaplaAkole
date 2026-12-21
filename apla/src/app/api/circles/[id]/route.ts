import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const circle = await prisma.revenueCircle.update({
    where: { id: params.id },
    data: {
      ...body,
      totalVillages:
        body.totalVillages !== undefined ? Number(body.totalVillages) : undefined,
      totalGrampanchayats:
        body.totalGrampanchayats !== undefined
          ? Number(body.totalGrampanchayats)
          : undefined
    }
  });
  return NextResponse.json({ circle });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await prisma.revenueCircle.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
