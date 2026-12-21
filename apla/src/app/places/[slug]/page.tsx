import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PlaceDetailClient from "@/components/PlaceDetailClient";

export const dynamic = "force-dynamic";

export default async function PlaceDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const place = await prisma.place.findUnique({
    where: { slug: params.slug }
  });

  if (!place) {
    notFound();
  }

  return <PlaceDetailClient place={place} />;
}
