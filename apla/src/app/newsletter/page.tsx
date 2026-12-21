import { prisma } from "@/lib/prisma";
import NewsletterClient from "@/components/NewsletterClient";

export const dynamic = "force-dynamic";

export default async function NewsletterPage() {
  const [places, works, notices, mla, latestIssue] = await Promise.all([
    prisma.place.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
      take: 6
    }),
    prisma.developmentWork.findMany({
      orderBy: { createdAt: "desc" },
      take: 4
    }),
    prisma.notice.findMany({
      where: { isPinned: true },
      orderBy: [{ isUrgent: "desc" }, { createdAt: "desc" }],
      take: 3
    }),
    prisma.representative.findFirst({
      where: { isMla: true },
      orderBy: { displayOrder: "asc" }
    }),
    (
      prisma as unknown as {
        newsletterIssue?: {
          findFirst: (args: unknown) => Promise<{
            titleEn: string;
            titleMr: string;
            issueLabelEn: string;
            issueLabelMr: string;
            summaryEn: string;
            summaryMr: string;
            coverImage: string;
          } | null>;
        };
      }
    ).newsletterIssue
      ?.findFirst({
        where: { isPublished: true },
        orderBy: { createdAt: "desc" }
      })
      .catch(() => null) ?? Promise.resolve(null)
  ]);

  return (
    <NewsletterClient
      places={places}
      works={works}
      notices={notices}
      mla={mla}
      latestIssue={latestIssue}
    />
  );
}
