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
  const work = await prisma.developmentWork.update({
    where: { id: params.id },
    data: {
      ...body,
      progressPercent:
        body.progressPercent !== undefined
          ? Number(body.progressPercent)
          : undefined
    }
  });
  return NextResponse.json({ work });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const staff = await requireStaff();
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await prisma.developmentWork.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
