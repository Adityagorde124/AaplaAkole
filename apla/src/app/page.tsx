import { prisma } from "@/lib/prisma";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [places, temples, featuredColleges, featuredHotels, mla, works, notices, sponsors] =
    await Promise.all([
      prisma.place.findMany({
        where: { featured: true },
        orderBy: { createdAt: "asc" },
        take: 6
      }),
      prisma.place.findMany({
        where: {
          category: { in: ["ANCIENT_TEMPLE", "ANCIENT_TEMPLES"] }
        },
        orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
        take: 5
      }),
      prisma.college.findMany({
        orderBy: [{ isFeatured: "desc" }, { establishedYear: "asc" }],
        take: 3
      }),
      prisma.hotelResort.findMany({
        orderBy: [{ isSponsor: "desc" }, { isFeatured: "desc" }],
        take: 3
      }),
      prisma.representative.findFirst({
        where: { isMla: true },
        orderBy: { displayOrder: "asc" }
      }),
      prisma.developmentWork.findMany({
        select: { status: true }
      }),
      prisma.notice.findMany({
        where: { isPinned: true },
        orderBy: [{ isUrgent: "desc" }, { createdAt: "desc" }]
      }),
      prisma.sponsor.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: "asc" }
      })
    ]);

  const workStats = {
    total: works.length,
    completed: works.filter((w) => w.status === "COMPLETED").length,
    inProgress: works.filter((w) => w.status === "IN_PROGRESS").length
  };

  return (
    <HomeClient
      places={places}
      temples={temples}
      featuredColleges={featuredColleges}
      featuredHotels={featuredHotels}
      mla={mla}
      workStats={workStats}
      notices={notices}
      sponsors={sponsors}
    />
  );
}
