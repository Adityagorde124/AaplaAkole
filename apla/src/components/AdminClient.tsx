"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Briefcase,
  Building2,
  MessageSquareWarning,
  Megaphone,
  Plus,
  Trash2,
  Save,
  ShieldCheck,
  GraduationCap,
  Hotel,
  BookOpen
} from "lucide-react";

type TabKey =
  | "places"
  | "works"
  | "tahsil"
  | "grievances"
  | "notices"
  | "colleges"
  | "hotels"
  | "newsletter";

interface AdminProps {
  user: { name: string; email: string; role: string };
  initialPlaces: Array<{
    id: string;
    slug: string;
    nameEn: string;
    nameMr: string;
    category: string;
    distanceAkole: string;
    featured: boolean;
  }>;
  initialReps: Array<{
    id: string;
    nameEn: string;
    nameMr: string;
    designationEn: string;
  }>;
  initialWorks: Array<{
    id: string;
    titleEn: string;
    titleMr: string;
    villageEn: string;
    circleName: string;
    category: string;
    status: string;
    budgetEn: string;
    progressPercent: number;
  }>;
  initialCircles: Array<{
    id: string;
    code: string;
    nameEn: string;
    nameMr: string;
    circleOfficerName: string;
    villages: Array<{ id: string; nameEn: string; nameMr: string }>;
  }>;
  initialOfficials: Array<{
    id: string;
    nameEn: string;
    postEn: string;
    phone: string;
  }>;
  initialGrievances: Array<{
    id: string;
    ticketId: string;
    citizenName: string;
    mobile: string;
    circleName: string;
    category: string;
    description: string;
    status: string;
    adminRemarks: string | null;
  }>;
  initialNotices: Array<{
    id: string;
    titleEn: string;
    titleMr: string;
    category: string;
    isUrgent: boolean;
  }>;
  initialSponsors: Array<{
    id: string;
    nameEn: string;
    nameMr: string;
    tier: string;
    isActive: boolean;
  }>;
  initialColleges: Array<{
    id: string;
    nameEn: string;
    nameMr: string;
    locationEn: string;
    category: string;
    affiliationEn: string;
    coursesOffered: string;
    establishedYear: number;
    isFeatured: boolean;
  }>;
  initialHotels: Array<{
    id: string;
    nameEn: string;
    nameMr: string;
    areaEn: string;
    type: string;
    priceRange: string;
    contactPhone: string;
    isSponsor: boolean;
  }>;
}

export default function AdminClient({
  user,
  initialPlaces,
  initialReps,
  initialWorks,
  initialCircles,
  initialOfficials,
  initialGrievances,
  initialNotices,
  initialSponsors,
  initialColleges,
  initialHotels
}: AdminProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("grievances");
  const [places, setPlaces] = useState(initialPlaces);
  const [works, setWorks] = useState(initialWorks);
  const [officials, setOfficials] = useState(initialOfficials);
  const [grievances, setGrievances] = useState(initialGrievances);
  const [notices, setNotices] = useState(initialNotices);
  const [sponsors, setSponsors] = useState(initialSponsors);
  const [circles, setCircles] = useState(initialCircles);
  const [colleges, setColleges] = useState(initialColleges);
  const [nlTitleMr, setNlTitleMr] = useState("अकोले: एक अनोखं जग");
  const [nlTitleEn, setNlTitleEn] = useState("Akole: A Unique World");
  const [nlIssueMr, setNlIssueMr] = useState("");
  const [nlIssueEn, setNlIssueEn] = useState("");
  const [nlSummaryMr, setNlSummaryMr] = useState("");
  const [nlSummaryEn, setNlSummaryEn] = useState("");
  const [nlCoverImage, setNlCoverImage] = useState(
    "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=80"
  );
  const [nlPublishing, setNlPublishing] = useState(false);

  const publishNewsletterIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    setNlPublishing(true);
    try {
      const res = await fetch("/api/newsletter/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titleMr: nlTitleMr,
          titleEn: nlTitleEn,
          issueLabelMr: nlIssueMr,
          issueLabelEn: nlIssueEn,
          summaryMr: nlSummaryMr,
          summaryEn: nlSummaryEn,
          coverImage: nlCoverImage
        })
      });
      if (res.ok) {
        setNlIssueMr("");
        setNlIssueEn("");
        setNlSummaryMr("");
        setNlSummaryEn("");
        notify("Newsletter issue published to /newsletter!");
      } else {
        notify("Failed to publish newsletter issue.");
      }
    } finally {
      setNlPublishing(false);
    }
  };
  const [hotels, setHotels] = useState(initialHotels);
  const [toast, setToast] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // --- Place Form State ---
  const [pNameEn, setPNameEn] = useState("");
  const [pNameMr, setPNameMr] = useState("");
  const [pCategory, setPCategory] = useState("FORTS_PEAKS");
  const [pShortEn, setPShortEn] = useState("");
  const [pShortMr, setPShortMr] = useState("");
  const [pLat, setPLat] = useState("19.55");
  const [pLng, setPLng] = useState("73.80");

  // --- Work Form State ---
  const [wTitleEn, setWTitleEn] = useState("");
  const [wTitleMr, setWTitleMr] = useState("");
  const [wVillageEn, setWVillageEn] = useState("");
  const [wCircle, setWCircle] = useState(circles[0]?.nameEn || "Akole");
  const [wCat, setWCat] = useState("ROADS_BRIDGES");
  const [wStatus, setWStatus] = useState("SANCTIONED");
  const [wBudget, setWBudget] = useState("₹ 2.50 Cr");

  // --- Official & Village Form State ---
  const [oNameEn, setONameEn] = useState("");
  const [oPostEn, setOPostEn] = useState("");
  const [oPhone, setOPhone] = useState("");
  const [vNameEn, setVNameEn] = useState("");
  const [vNameMr, setVNameMr] = useState("");
  const [vCircleId, setVCircleId] = useState(circles[0]?.id || "");

  // --- Notice & Sponsor Form State ---
  const [nTitleEn, setNTitleEn] = useState("");
  const [nTitleMr, setNTitleMr] = useState("");
  const [nContentEn, setNContentEn] = useState("");
  const [nUrgent, setNUrgent] = useState(true);
  const [sNameEn, setSNameEn] = useState("");
  const [sNameMr, setSNameMr] = useState("");
  const [sTaglineEn, setSTaglineEn] = useState("");
  const [sTier, setSTier] = useState("ASSOCIATE");

  // --- Grievance Edits ---
  const [gEdits, setGEdits] = useState<
    Record<string, { status: string; adminRemarks: string }>
  >(() => {
    const map: Record<string, { status: string; adminRemarks: string }> = {};
    for (const g of initialGrievances) {
      map[g.id] = { status: g.status, adminRemarks: g.adminRemarks || "" };
    }
    return map;
  });

  // Handlers
  const addPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/places", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: pNameEn,
        nameMr: pNameMr || pNameEn,
        slug: pNameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        category: pCategory,
        shortDescEn: pShortEn || pNameEn,
        shortDescMr: pShortMr || pNameMr || pNameEn,
        historyEn: pShortEn || pNameEn,
        historyMr: pShortMr || pNameMr || pNameEn,
        latitude: Number(pLat),
        longitude: Number(pLng),
        featured: false
      })
    });
    if (res.ok) {
      const { place } = await res.json();
      setPlaces([place, ...places]);
      setPNameEn("");
      setPNameMr("");
      setPShortEn("");
      setPShortMr("");
      notify("Place added.");
      router.refresh();
    }
  };

  const deletePlace = async (id: string) => {
    const res = await fetch(`/api/places/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPlaces(places.filter((p) => p.id !== id));
      notify("Place deleted.");
    }
  };

  const addWork = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/works", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleEn: wTitleEn,
        titleMr: wTitleMr || wTitleEn,
        villageEn: wVillageEn,
        villageMr: wVillageEn,
        circleName: wCircle,
        category: wCat,
        status: wStatus,
        budgetEn: wBudget,
        budgetMr: wBudget,
        descriptionEn: wTitleEn,
        descriptionMr: wTitleMr || wTitleEn,
        progressPercent: wStatus === "COMPLETED" ? 100 : wStatus === "IN_PROGRESS" ? 50 : 10
      })
    });
    if (res.ok) {
      const { work } = await res.json();
      setWorks([work, ...works]);
      setWTitleEn("");
      setWTitleMr("");
      setWVillageEn("");
      notify("Development work added.");
    }
  };

  const deleteWork = async (id: string) => {
    const res = await fetch(`/api/works/${id}`, { method: "DELETE" });
    if (res.ok) {
      setWorks(works.filter((w) => w.id !== id));
      notify("Work deleted.");
    }
  };

  const addOfficial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/officials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: oNameEn,
        nameMr: oNameEn,
        postEn: oPostEn,
        postMr: oPostEn,
        departmentEn: "Akole Taluka Administration",
        departmentMr: "अकोले तालुका प्रशासन",
        phone: oPhone
      })
    });
    if (res.ok) {
      const { official } = await res.json();
      setOfficials([...officials, official]);
      setONameEn("");
      setOPostEn("");
      setOPhone("");
      notify("Official added.");
    }
  };

  const deleteOfficial = async (id: string) => {
    const res = await fetch(`/api/officials/${id}`, { method: "DELETE" });
    if (res.ok) {
      setOfficials(officials.filter((o) => o.id !== id));
      notify("Official deleted.");
    }
  };

  const addVillage = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/villages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: vNameEn,
        nameMr: vNameMr || vNameEn,
        circleId: vCircleId
      })
    });
    if (res.ok) {
      const { village } = await res.json();
      setCircles(
        circles.map((c) =>
          c.id === vCircleId
            ? { ...c, villages: [...c.villages, village] }
            : c
        )
      );
      setVNameEn("");
      setVNameMr("");
      notify("Village added to circle.");
    }
  };

  const updateGrievance = async (id: string) => {
    const edit = gEdits[id];
    const res = await fetch(`/api/grievances/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(edit)
    });
    if (res.ok) {
      setGrievances(
        grievances.map((g) =>
          g.id === id
            ? { ...g, status: edit.status, adminRemarks: edit.adminRemarks }
            : g
        )
      );
      notify("Grievance updated.");
    }
  };

  const addNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleEn: nTitleEn,
        titleMr: nTitleMr || nTitleEn,
        contentEn: nContentEn || nTitleEn,
        contentMr: nContentEn || nTitleMr || nTitleEn,
        category: "ADVISORY",
        isUrgent: nUrgent,
        isPinned: true
      })
    });
    if (res.ok) {
      const { notice } = await res.json();
      setNotices([notice, ...notices]);
      setNTitleEn("");
      setNTitleMr("");
      setNContentEn("");
      notify("Notice published.");
    }
  };

  const deleteNotice = async (id: string) => {
    const res = await fetch(`/api/notices/${id}`, { method: "DELETE" });
    if (res.ok) {
      setNotices(notices.filter((n) => n.id !== id));
      notify("Notice removed.");
    }
  };

  const addSponsor = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/sponsors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: sNameEn,
        nameMr: sNameMr || sNameEn,
        taglineEn: sTaglineEn || "Regional Partner",
        taglineMr: sTaglineEn || "स्थानिक भागीदार",
        tier: sTier,
        isActive: true
      })
    });
    if (res.ok) {
      const { sponsor } = await res.json();
      setSponsors([...sponsors, sponsor]);
      setSNameEn("");
      setSNameMr("");
      setSTaglineEn("");
      notify("Sponsor added.");
    }
  };

  const deleteSponsor = async (id: string) => {
    const res = await fetch(`/api/sponsors/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSponsors(sponsors.filter((s) => s.id !== id));
      notify("Sponsor removed.");
    }
  };

  // --- Colleges State & Handlers ---
  const [cNameEn, setCNameEn] = useState("");
  const [cNameMr, setCNameMr] = useState("");
  const [cLocEn, setCLocEn] = useState("Akole Town");
  const [cCat, setCCat] = useState("ARTS_COMMERCE_SCIENCE");
  const [cAffEn, setCAffEn] = useState("Savitribai Phule Pune University (SPPU)");
  const [cCourses, setCCourses] = useState("");
  const [cYear, setCYear] = useState("2010");

  const addCollege = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/colleges", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: cNameEn,
        nameMr: cNameMr || cNameEn,
        locationEn: cLocEn,
        locationMr: cLocEn,
        category: cCat,
        affiliationEn: cAffEn,
        affiliationMr: cAffEn,
        coursesOffered: cCourses,
        establishedYear: Number(cYear) || 2010,
        isFeatured: false
      })
    });
    if (res.ok) {
      const { college } = await res.json();
      setColleges([college, ...colleges]);
      setCNameEn("");
      setCNameMr("");
      setCCourses("");
      notify("College added.");
    }
  };

  const toggleCollegeFeatured = async (id: string, current: boolean) => {
    const res = await fetch(`/api/colleges/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFeatured: !current })
    });
    if (res.ok) {
      setColleges(
        colleges.map((c) => (c.id === id ? { ...c, isFeatured: !current } : c))
      );
      notify("College featured status updated.");
    }
  };

  const deleteCollege = async (id: string) => {
    const res = await fetch(`/api/colleges/${id}`, { method: "DELETE" });
    if (res.ok) {
      setColleges(colleges.filter((c) => c.id !== id));
      notify("College deleted.");
    }
  };

  // --- Hotels & Resorts State & Handlers ---
  const [hNameEn, setHNameEn] = useState("");
  const [hNameMr, setHNameMr] = useState("");
  const [hAreaEn, setHAreaEn] = useState("Bhandardara / Shendi");
  const [hType, setHType] = useState("RESORT_STAY");
  const [hSpecEn, setHSpecEn] = useState("");
  const [hPrice, setHPrice] = useState("₹₹");
  const [hPhone, setHPhone] = useState("");
  const [hSponsor, setHSponsor] = useState(false);

  const addHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/hotels", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: hNameEn,
        nameMr: hNameMr || hNameEn,
        areaEn: hAreaEn,
        areaMr: hAreaEn,
        type: hType,
        specialtyEn: hSpecEn || hNameEn,
        specialtyMr: hSpecEn || hNameMr || hNameEn,
        priceRange: hPrice,
        contactPhone: hPhone,
        isSponsor: hSponsor,
        isFeatured: hSponsor
      })
    });
    if (res.ok) {
      const { hotel } = await res.json();
      setHotels([hotel, ...hotels]);
      setHNameEn("");
      setHNameMr("");
      setHSpecEn("");
      setHPhone("");
      setHSponsor(false);
      notify("Hotel / Resort added.");
    }
  };

  const toggleHotelSponsor = async (id: string, current: boolean) => {
    const res = await fetch(`/api/hotels/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isSponsor: !current })
    });
    if (res.ok) {
      setHotels(
        hotels.map((h) => (h.id === id ? { ...h, isSponsor: !current } : h))
      );
      notify("Hotel sponsor status updated.");
    }
  };

  const deleteHotel = async (id: string) => {
    const res = await fetch(`/api/hotels/${id}`, { method: "DELETE" });
    if (res.ok) {
      setHotels(hotels.filter((h) => h.id !== id));
      notify("Hotel / Resort deleted.");
    }
  };

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    {
      key: "grievances",
      label: "Citizen Grievances",
      icon: <MessageSquareWarning className="h-4 w-4" />
    },
    {
      key: "places",
      label: "Places & Heritage",
      icon: <MapPin className="h-4 w-4" />
    },
    {
      key: "colleges",
      label: "Colleges & Institutes",
      icon: <GraduationCap className="h-4 w-4" />
    },
    {
      key: "hotels",
      label: "Hotels & Sponsors",
      icon: <Hotel className="h-4 w-4" />
    },
    {
      key: "works",
      label: "Reps & Dev Works",
      icon: <Briefcase className="h-4 w-4" />
    },
    {
      key: "tahsil",
      label: "Tahsil & Circles",
      icon: <Building2 className="h-4 w-4" />
    },
    {
      key: "notices",
      label: "Notices & Sponsors",
      icon: <Megaphone className="h-4 w-4" />
    },
    {
      key: "newsletter",
      label: "E-Magazine / Newsletter",
      icon: <BookOpen className="h-4 w-4" />
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl bg-[#14532D] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <ShieldCheck className="h-4 w-4" />
            {user.role} PORTAL
          </div>
          <h1 className="text-2xl font-extrabold">
            Aapla Akole — Admin Management
          </h1>
          <p className="text-xs text-emerald-100">
            Signed in as {user.name} ({user.email})
          </p>
        </div>
        {toast && (
          <div className="rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white shadow">
            {toast}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-1.5">
          {tabs.map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-left text-sm font-bold transition ${
                tab === item.key
                  ? "bg-[#14532D] text-white shadow"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-6">
          {/* TAB 1: GRIEVANCES */}
          {tab === "grievances" && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#14532D]">
                Citizen Grievances ({grievances.length})
              </h2>
              {grievances.map((g) => (
                <div
                  key={g.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-extrabold text-[#14532D]">
                      {g.ticketId}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {g.citizenName} • {g.mobile} • {g.circleName} ({g.category})
                    </span>
                  </div>
                  <p className="text-sm text-slate-700">{g.description}</p>
                  <div className="grid gap-3 sm:grid-cols-12 pt-1">
                    <select
                      value={gEdits[g.id]?.status || g.status}
                      onChange={(e) =>
                        setGEdits({
                          ...gEdits,
                          [g.id]: {
                            ...gEdits[g.id],
                            status: e.target.value
                          }
                        })
                      }
                      className="sm:col-span-4 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold"
                    >
                      <option value="SUBMITTED">Submitted</option>
                      <option value="UNDER_REVIEW">Under Review</option>
                      <option value="FORWARDED">Forwarded to Dept</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Admin remarks..."
                      value={gEdits[g.id]?.adminRemarks || ""}
                      onChange={(e) =>
                        setGEdits({
                          ...gEdits,
                          [g.id]: {
                            ...gEdits[g.id],
                            adminRemarks: e.target.value
                          }
                        })
                      }
                      className="sm:col-span-6 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                    <button
                      onClick={() => updateGrievance(g.id)}
                      className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-[#14532D] px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: PLACES */}
          {tab === "places" && (
            <div className="space-y-6">
              <form
                onSubmit={addPlace}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
              >
                <h2 className="text-lg font-extrabold text-[#14532D] flex items-center gap-1.5">
                  <Plus className="h-4 w-4" /> Add Place / Heritage Site
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Name (English)"
                    value={pNameEn}
                    onChange={(e) => setPNameEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Name (Marathi)"
                    value={pNameMr}
                    onChange={(e) => setPNameMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="FORTS_PEAKS">Forts & Peaks</option>
                    <option value="DAMS_WATERFALLS">Dams & Waterfalls</option>
                    <option value="ANCIENT_TEMPLES">Ancient Temples</option>
                    <option value="CULTURE_HERITAGE">Culture & Heritage</option>
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Lat (19.55)"
                      value={pLat}
                      onChange={(e) => setPLat(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      placeholder="Lng (73.80)"
                      value={pLng}
                      onChange={(e) => setPLng(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <input
                    placeholder="Short Description (EN)"
                    value={pShortEn}
                    onChange={(e) => setPShortEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Short Description (MR)"
                    value={pShortMr}
                    onChange={(e) => setPShortMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#14532D] px-5 py-2 text-xs font-bold text-white"
                >
                  Save Place
                </button>
              </form>

              <div className="space-y-2">
                {places.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-slate-900">
                        {p.nameMr} / {p.nameEn}
                      </p>
                      <p className="text-xs text-slate-500">
                        {p.category} • {p.distanceAkole}
                      </p>
                    </div>
                    <button
                      onClick={() => deletePlace(p.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: REPS & WORKS */}
          {tab === "works" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-extrabold text-slate-900 mb-3">
                  Representatives ({initialReps.length})
                </h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {initialReps.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                    >
                      <p className="font-bold text-[#14532D]">
                        {r.nameMr} ({r.nameEn})
                      </p>
                      <p className="text-slate-500">{r.designationEn}</p>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={addWork}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
              >
                <h2 className="text-lg font-extrabold text-[#14532D] flex items-center gap-1.5">
                  <Plus className="h-4 w-4" /> Add Development Work
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Project Title (EN)"
                    value={wTitleEn}
                    onChange={(e) => setWTitleEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Project Title (MR)"
                    value={wTitleMr}
                    onChange={(e) => setWTitleMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Village Name"
                    value={wVillageEn}
                    onChange={(e) => setWVillageEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <select
                    value={wCircle}
                    onChange={(e) => setWCircle(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {circles.map((c) => (
                      <option key={c.id} value={c.nameEn}>
                        {c.nameEn}
                      </option>
                    ))}
                  </select>
                  <select
                    value={wCat}
                    onChange={(e) => setWCat(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="ROADS_BRIDGES">Roads & Bridges</option>
                    <option value="WATER_IRRIGATION">Water & Irrigation</option>
                    <option value="TOURISM_HERITAGE">Tourism & Heritage</option>
                    <option value="EDUCATION_HEALTH">Education & Health</option>
                  </select>
                  <select
                    value={wStatus}
                    onChange={(e) => setWStatus(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="SANCTIONED">Sanctioned</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                  <input
                    placeholder="Budget (e.g. ₹ 2.50 Cr)"
                    value={wBudget}
                    onChange={(e) => setWBudget(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#14532D] px-5 py-2 text-xs font-bold text-white"
                >
                  Save Work
                </button>
              </form>

              <div className="space-y-2">
                {works.map((w) => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{w.titleEn}</p>
                      <p className="text-xs text-slate-500">
                        {w.villageEn} ({w.circleName}) • {w.status} • {w.budgetEn}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteWork(w.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: TAHSIL & CIRCLES */}
          {tab === "tahsil" && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <form
                  onSubmit={addOfficial}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <h2 className="text-base font-extrabold text-[#14532D]">
                    Add Tahsil Official
                  </h2>
                  <input
                    required
                    placeholder="Official Name"
                    value={oNameEn}
                    onChange={(e) => setONameEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Post / Designation"
                    value={oPostEn}
                    onChange={(e) => setOPostEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Phone"
                    value={oPhone}
                    onChange={(e) => setOPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white"
                  >
                    Add Official
                  </button>
                </form>

                <form
                  onSubmit={addVillage}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <h2 className="text-base font-extrabold text-[#14532D]">
                    Add Village to Revenue Circle
                  </h2>
                  <select
                    value={vCircleId}
                    onChange={(e) => setVCircleId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {circles.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nameEn} ({c.nameMr})
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    placeholder="Village Name (EN)"
                    value={vNameEn}
                    onChange={(e) => setVNameEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Village Name (MR)"
                    value={vNameMr}
                    onChange={(e) => setVNameMr(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white"
                  >
                    Add Village
                  </button>
                </form>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-700">
                  Tahsil Officials ({officials.length})
                </h3>
                {officials.map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{o.nameEn}</p>
                      <p className="text-xs text-slate-500">
                        {o.postEn} • {o.phone}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteOfficial(o.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: NOTICES & SPONSORS */}
          {tab === "notices" && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <form
                  onSubmit={addNotice}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <h2 className="text-base font-extrabold text-[#14532D]">
                    Publish Urgent Notice
                  </h2>
                  <input
                    required
                    placeholder="Title (EN)"
                    value={nTitleEn}
                    onChange={(e) => setNTitleEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Title (MR)"
                    value={nTitleMr}
                    onChange={(e) => setNTitleMr(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <textarea
                    placeholder="Content / Details"
                    value={nContentEn}
                    onChange={(e) => setNContentEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <label className="flex items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={nUrgent}
                      onChange={(e) => setNUrgent(e.target.checked)}
                    />
                    Mark as Urgent Ticker
                  </label>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white"
                  >
                    Publish Notice
                  </button>
                </form>

                <form
                  onSubmit={addSponsor}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <h2 className="text-base font-extrabold text-[#14532D]">
                    Add Homepage Sponsor
                  </h2>
                  <input
                    required
                    placeholder="Sponsor Name (EN)"
                    value={sNameEn}
                    onChange={(e) => setSNameEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Sponsor Name (MR)"
                    value={sNameMr}
                    onChange={(e) => setSNameMr(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Tagline"
                    value={sTaglineEn}
                    onChange={(e) => setSTaglineEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <select
                    value={sTier}
                    onChange={(e) => setSTier(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="CHIEF_PATRON">Chief Patron</option>
                    <option value="ASSOCIATE">Associate Sponsor</option>
                    <option value="INSTITUTIONAL">Institutional Partner</option>
                  </select>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white"
                  >
                    Add Sponsor
                  </button>
                </form>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-700">
                    Active Notices ({notices.length})
                  </h3>
                  {notices.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs"
                    >
                      <span className="font-bold text-slate-800">{n.titleEn}</span>
                      <button
                        onClick={() => deleteNotice(n.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-700">
                    Sponsors ({sponsors.length})
                  </h3>
                  {sponsors.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-800">{s.nameEn}</p>
                        <p className="text-slate-500">{s.tier}</p>
                      </div>
                      <button
                        onClick={() => deleteSponsor(s.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: COLLEGES */}
          {tab === "colleges" && (
            <div className="space-y-6">
              <form
                onSubmit={addCollege}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
              >
                <h2 className="text-lg font-extrabold text-[#14532D] flex items-center gap-1.5">
                  <Plus className="h-4 w-4" /> Add College / Institute
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="College Name (EN)"
                    value={cNameEn}
                    onChange={(e) => setCNameEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="College Name (MR)"
                    value={cNameMr}
                    onChange={(e) => setCNameMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Location (e.g. Akole Town)"
                    value={cLocEn}
                    onChange={(e) => setCLocEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <select
                    value={cCat}
                    onChange={(e) => setCCat(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="ARTS_COMMERCE_SCIENCE">Arts / Commerce / Science</option>
                    <option value="ENGINEERING_POLYTECHNIC">Engineering / Polytechnic</option>
                    <option value="PHARMACY">Pharmacy</option>
                    <option value="MANAGEMENT_IT">Management / IT</option>
                  </select>
                  <input
                    placeholder="Affiliation (e.g. SPPU Pune)"
                    value={cAffEn}
                    onChange={(e) => setCAffEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Established Year"
                    value={cYear}
                    onChange={(e) => setCYear(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Courses Offered (e.g. B.A., B.Sc., BCA)"
                    value={cCourses}
                    onChange={(e) => setCCourses(e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#14532D] px-5 py-2 text-xs font-bold text-white"
                >
                  Save College
                </button>
              </form>

              <div className="space-y-2">
                {colleges.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{c.nameEn}</p>
                      <p className="text-xs text-slate-500">
                        {c.locationEn} • {c.category} • Estd. {c.establishedYear}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCollegeFeatured(c.id, c.isFeatured)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                          c.isFeatured
                            ? "bg-emerald-100 text-[#14532D]"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {c.isFeatured ? "Featured ✓" : "Mark Featured"}
                      </button>
                      <button
                        onClick={() => deleteCollege(c.id)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: HOTELS & SPONSORS */}
          {tab === "hotels" && (
            <div className="space-y-6">
              <form
                onSubmit={addHotel}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
              >
                <h2 className="text-lg font-extrabold text-[#14532D] flex items-center gap-1.5">
                  <Plus className="h-4 w-4" /> Add Hotel / Resort / Dining
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Hotel / Resort Name (EN)"
                    value={hNameEn}
                    onChange={(e) => setHNameEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Hotel / Resort Name (MR)"
                    value={hNameMr}
                    onChange={(e) => setHNameMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <select
                    value={hAreaEn}
                    onChange={(e) => setHAreaEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="Bhandardara / Shendi">Bhandardara / Shendi</option>
                    <option value="Akole Town">Akole Town</option>
                  </select>
                  <select
                    value={hType}
                    onChange={(e) => setHType(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option value="RESORT_STAY">Resort Stay</option>
                    <option value="FAMILY_RESTAURANT">Family Restaurant</option>
                    <option value="HOTEL_LODGING">Hotel Lodging</option>
                    <option value="AGRO_TOURISM">Agro Tourism</option>
                  </select>
                  <input
                    placeholder="Price Range (₹₹ / ₹₹₹ / ₹₹₹₹)"
                    value={hPrice}
                    onChange={(e) => setHPrice(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Contact Phone"
                    value={hPhone}
                    onChange={(e) => setHPhone(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Specialty / Highlights"
                    value={hSpecEn}
                    onChange={(e) => setHSpecEn(e.target.value)}
                    className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={hSponsor}
                    onChange={(e) => setHSponsor(e.target.checked)}
                  />
                  Featured Paid Sponsor (pinned at top)
                </label>
                <button
                  type="submit"
                  className="rounded-xl bg-[#D97706] px-5 py-2 text-xs font-bold text-white"
                >
                  Save Hotel / Resort
                </button>
              </form>

              <div className="space-y-2">
                {hotels.map((h) => (
                  <div
                    key={h.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{h.nameEn}</p>
                      <p className="text-xs text-slate-500">
                        {h.areaEn} • {h.type} • {h.priceRange} • {h.contactPhone}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleHotelSponsor(h.id, h.isSponsor)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                          h.isSponsor
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {h.isSponsor ? "Sponsor ★" : "Make Sponsor"}
                      </button>
                      <button
                        onClick={() => deleteHotel(h.id)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "newsletter" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#14532D]">
                  Publish Monthly E-Magazine Issue (/newsletter)
                </h2>
                <p className="text-xs text-slate-500">
                  Create a new issue cover &amp; editorial for आपलं अकोले ई-मासिक.
                </p>
              </div>
              <form
                onSubmit={publishNewsletterIssue}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Title (Marathi) e.g. अकोले: एक अनोखं जग"
                    value={nlTitleMr}
                    onChange={(e) => setNlTitleMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Title (English) e.g. Akole: A Unique World"
                    value={nlTitleEn}
                    onChange={(e) => setNlTitleEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Issue Label (Marathi) e.g. जानेवारी २०२७ / अंक २"
                    value={nlIssueMr}
                    onChange={(e) => setNlIssueMr(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Issue Label (English) e.g. January 2027 / Issue 2"
                    value={nlIssueEn}
                    onChange={(e) => setNlIssueEn(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  placeholder="Cover Image URL"
                  value={nlCoverImage}
                  onChange={(e) => setNlCoverImage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Editorial Summary (Marathi)"
                  value={nlSummaryMr}
                  onChange={(e) => setNlSummaryMr(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Editorial Summary (English)"
                  value={nlSummaryEn}
                  onChange={(e) => setNlSummaryEn(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={nlPublishing}
                  className="rounded-xl bg-[#14532D] px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60"
                >
                  {nlPublishing ? "Publishing..." : "Publish Newsletter Issue"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
