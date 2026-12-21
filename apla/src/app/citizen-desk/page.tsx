import { prisma } from "@/lib/prisma";
import CitizenDeskClient from "@/components/CitizenDeskClient";

export const dynamic = "force-dynamic";

export default async function CitizenDeskPage() {
  const circles = await prisma.revenueCircle.findMany({
    select: { nameEn: true, nameMr: true },
    orderBy: { code: "asc" }
  });

  return <CitizenDeskClient circles={circles} />;
}
