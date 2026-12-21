import { prisma } from "@/lib/prisma";
import TahsilClient from "@/components/TahsilClient";

export const dynamic = "force-dynamic";

export default async function TahsilPage() {
  const [circles, officials, services] = await Promise.all([
    prisma.revenueCircle.findMany({
      include: { villages: { orderBy: { nameEn: "asc" } } },
      orderBy: { code: "asc" }
    }),
    prisma.tahsilOfficial.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.citizenService.findMany({ orderBy: { displayOrder: "asc" } })
  ]);

  return (
    <TahsilClient
      circles={circles}
      officials={officials}
      services={services}
    />
  );
}
