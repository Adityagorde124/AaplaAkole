import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import AdminClient from "@/components/AdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireStaff();
  if (!user) {
    redirect("/login");
  }

  const [
    places,
    reps,
    works,
    circles,
    officials,
    grievances,
    notices,
    sponsors,
    colleges,
    hotels
  ] = await Promise.all([
    prisma.place.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.representative.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.developmentWork.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.revenueCircle.findMany({
      include: { villages: true },
      orderBy: { code: "asc" }
    }),
    prisma.tahsilOfficial.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.grievance.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.notice.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.sponsor.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.college.findMany({ orderBy: [{ isFeatured: "desc" }, { establishedYear: "asc" }] }),
    prisma.hotelResort.findMany({ orderBy: [{ isSponsor: "desc" }, { nameEn: "asc" }] })
  ]);

  return (
    <AdminClient
      user={user}
      initialPlaces={places}
      initialReps={reps}
      initialWorks={works}
      initialCircles={circles}
      initialOfficials={officials}
      initialGrievances={grievances}
      initialNotices={notices}
      initialSponsors={sponsors}
      initialColleges={colleges}
      initialHotels={hotels}
    />
  );
}
