import { prisma } from "@/lib/prisma";
import PlacesClient from "@/components/PlacesClient";

export const dynamic = "force-dynamic";

export default async function PlacesPage() {
  const places = await prisma.place.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "asc" }]
  });

  return <PlacesClient places={places} />;
}
