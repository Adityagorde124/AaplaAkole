import { prisma } from "@/lib/prisma";
import DirectoryClient from "@/components/DirectoryClient";

export const dynamic = "force-dynamic";

export default async function DirectoryPage() {
  const [colleges, hotels] = await Promise.all([
    prisma.college.findMany({
      orderBy: [{ isFeatured: "desc" }, { establishedYear: "asc" }]
    }),
    prisma.hotelResort.findMany({
      orderBy: [{ isSponsor: "desc" }, { isFeatured: "desc" }, { nameEn: "asc" }]
    })
  ]);

  return <DirectoryClient colleges={colleges} hotels={hotels} />;
}
