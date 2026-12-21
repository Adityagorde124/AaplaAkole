import { prisma } from "@/lib/prisma";
import LeadershipClient from "@/components/LeadershipClient";

export const dynamic = "force-dynamic";

export default async function LeadershipPage() {
  const [representatives, works, circles] = await Promise.all([
    prisma.representative.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.developmentWork.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.revenueCircle.findMany({
      select: { nameEn: true, nameMr: true },
      orderBy: { code: "asc" }
    })
  ]);

  return (
    <LeadershipClient
      representatives={representatives}
      works={works}
      circles={circles}
    />
  );
}
