"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Bus,
  Compass,
  Sprout,
  Briefcase,
  CalendarDays,
  FileCheck2,
  Clock,
  ExternalLink,
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  MapPin,
  CheckCircle2
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  BUS_TIMETABLE,
  TRIP_CIRCUITS,
  APMC_RATES,
  JOB_NOTICES,
  FESTIVAL_EVENTS,
  SCHEME_GUIDES
} from "@/lib/akoleHubData";

type HubTab = "bus" | "trip" | "apmc" | "jobs" | "yatra" | "schemes";

export default function AkoleHubClient() {
  const { lang, pick } = useLanguage();
  const isMr = lang === "mr";
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<HubTab>("bus");
  const [busQuery, setBusQuery] = useState("");
  const [selectedCircuit, setSelectedCircuit] = useState(TRIP_CIRCUITS[0].id);
  const [jobFilter, setJobFilter] = useState<"ALL" | "JOB" | "EXAM" | "SCHOLARSHIP">("ALL");
  const [selectedScheme, setSelectedScheme] = useState(SCHEME_GUIDES[0].id);

  useEffect(() => {
    const t = searchParams.get("tab") as HubTab | null;
    if (t && ["bus", "trip", "apmc", "jobs", "yatra", "schemes"].includes(t)) {
      setActiveTab(t);
    }
  }, [searchParams]);

  const tabs: { id: HubTab; labelMr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: "bus", labelMr: "बस वेळापत्रक", labelEn: "ST Bus Timetable", icon: <Bus className="h-4 w-4" /> },
    { id: "trip", labelMr: "सहल नियोजक", labelEn: "Trip Planner", icon: <Compass className="h-4 w-4" /> },
    { id: "apmc", labelMr: "बाजार समिती दर", labelEn: "APMC Rates", icon: <Sprout className="h-4 w-4" /> },
    { id: "jobs", labelMr: "नोकरी व शिष्यवृत्ती", labelEn: "Jobs & Exams", icon: <Briefcase className="h-4 w-4" /> },
    { id: "yatra", labelMr: "यात्रा दिनदर्शिका", labelEn: "Yatra Calendar", icon: <CalendarDays className="h-4 w-4" /> },
    { id: "schemes", labelMr: "योजना व ७/१२ मदत", labelEn: "Scheme Helper", icon: <FileCheck2 className="h-4 w-4" /> }
  ];

  const filteredBuses = BUS_TIMETABLE.filter((b) => {
    const q = busQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      b.destinationEn.toLowerCase().includes(q) ||
      b.destinationMr.toLowerCase().includes(q) ||
      b.viaEn.toLowerCase().includes(q)
    );
  });

  const currentCircuit =
    TRIP_CIRCUITS.find((c) => c.id === selectedCircuit) || TRIP_CIRCUITS[0];

  const filteredJobs =
    jobFilter === "ALL"
      ? JOB_NOTICES
      : JOB_NOTICES.filter((j) => j.category === jobFilter);

  const currentScheme =
    SCHEME_GUIDES.find((s) => s.id === selectedScheme) || SCHEME_GUIDES[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-[#9a3412]">
          {isMr ? "नागरिक, शेतकरी व पर्यटक सुविधा केंद्र" : "Citizen, Farmer & Tourist Utility Hub"}
        </span>
        <h1 className="text-3xl font-extrabold text-[#14532D] sm:text-4xl">
          {isMr ? "अकोले तालुका सुविधा कक्ष" : "Akole Taluka Utility Hub"}
        </h1>
        <p className="text-sm text-slate-600 sm:text-base">
          {isMr
            ? "अकोले बस स्थानक वेळापत्रक, सहल नियोजन, बाजार भाव, नोकरी व शिष्यवृत्ती, यात्रा दिनदर्शिका आणि शासकीय योजना माहिती"
            : "MSRTC bus timings, weekend trip planner, APMC market rates, jobs & scholarships, festival calendar, and scheme checklists"}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? "bg-[#14532D] text-white shadow-md"
                  : "border border-emerald-900/15 bg-white/40 text-slate-800 hover:bg-white/75"
              }`}
            >
              {tab.icon}
              {isMr ? tab.labelMr : tab.labelEn}
            </button>
          );
        })}
      </div>

      {/* 1. MSRTC BUS TIMETABLE */}
      {activeTab === "bus" && (
        <section className="rounded-3xl border border-emerald-900/15 bg-white/40 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-[#14532D] sm:text-2xl">
                {isMr ? "अकोले एस.टी. बस स्थानक वेळापत्रक (MSRTC)" : "Akole ST Bus Stand Timetable (MSRTC)"}
              </h2>
              <p className="text-xs text-slate-600 sm:text-sm">
                {isMr
                  ? "अकोले शहरातून प्रमुख गावे व शहरांसाठी सुटणाऱ्या बसेसची अंदाजित वेळ"
                  : "Approximate daily departure schedule from Akole Bus Stand"}
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={busQuery}
                onChange={(e) => setBusQuery(e.target.value)}
                placeholder={isMr ? "ठिकाण शोधा (उदा. भंडारदरा)..." : "Search destination..."}
                className="w-full rounded-xl border border-slate-200 bg-white/80 py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredBuses.map((bus) => (
              <div
                key={bus.id}
                className="rounded-2xl border border-emerald-900/15 bg-white/55 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#14532D]">
                      {pick(bus.destinationMr, bus.destinationEn)}
                    </h3>
                    <p className="text-xs text-slate-600">{pick(bus.viaMr, bus.viaEn)}</p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                    {pick(bus.frequencyMr, bus.frequencyEn)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {bus.timings.map((time) => (
                    <span
                      key={time}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-900/15 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-800"
                    >
                      <Clock className="h-3 w-3 text-[#D97706]" />
                      {time}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. TRIP PLANNER */}
      {activeTab === "trip" && (
        <section className="rounded-3xl border border-emerald-900/15 bg-white/40 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {TRIP_CIRCUITS.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCircuit(c.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedCircuit === c.id
                    ? "bg-[#D97706] text-white shadow"
                    : "border border-amber-500/30 bg-white/60 text-slate-800 hover:bg-white"
                }`}
              >
                {pick(c.titleMr, c.titleEn)}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-900/15 bg-white/60 p-6 space-y-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#14532D]">
                  {pick(currentCircuit.titleMr, currentCircuit.titleEn)}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  {isMr ? "कोणासाठी उपयुक्त:" : "Best for:"}{" "}
                  {pick(currentCircuit.bestForMr, currentCircuit.bestForEn)}
                </p>
              </div>
              <span className="self-start rounded-full bg-[#14532D] px-3 py-1 text-xs font-bold text-white">
                {pick(currentCircuit.durationMr, currentCircuit.durationEn)}
              </span>
            </div>

            <div className="space-y-3">
              {currentCircuit.stops.map((stop, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-4"
                >
                  <span className="shrink-0 rounded-lg bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                    {stop.time}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#14532D] text-sm sm:text-base flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#D97706]" />
                      {pick(stop.placeMr, stop.placeEn)}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {pick(stop.noteMr, stop.noteEn)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border-l-4 border-[#D97706] bg-amber-50/80 p-3.5 text-xs font-semibold text-amber-900">
              💡 {pick(currentCircuit.guideTipMr, currentCircuit.guideTipEn)}
            </div>
          </div>
        </section>
      )}

      {/* 3. APMC MARKET RATES */}
      {activeTab === "apmc" && (
        <section className="rounded-3xl border border-emerald-900/15 bg-white/40 p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-[#14532D] sm:text-2xl">
              {isMr ? "अकोले कृषी उत्पन्न बाजार समिती (सरासरी दर)" : "Akole APMC Market Yard Rates (Indicative)"}
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              {isMr
                ? "भात, कांदा, टोमॅटो, बाजरी, सोयाबीन आणि दूध संकलन दर"
                : "Indicative mandi rates for Paddy, Onion, Tomato, Bajra, Soybean & Dairy"}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-emerald-900/15 bg-white/65">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#14532D] text-white text-xs uppercase">
                <tr>
                  <th className="px-4 py-3">{isMr ? "शेतमाल" : "Commodity"}</th>
                  <th className="px-4 py-3">{isMr ? "परिमाण" : "Unit"}</th>
                  <th className="px-4 py-3">{isMr ? "किमान" : "Min"}</th>
                  <th className="px-4 py-3">{isMr ? "कमाल" : "Max"}</th>
                  <th className="px-4 py-3">{isMr ? "सरासरी (Modal)" : "Modal"}</th>
                  <th className="px-4 py-3">{isMr ? "कल" : "Trend"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                {APMC_RATES.map((r) => (
                  <tr key={r.id} className="hover:bg-emerald-50/40">
                    <td className="px-4 py-3 font-bold text-slate-900">
                      {pick(r.commodityMr, r.commodityEn)}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {pick(r.unitMr, r.unitEn)}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.minPrice}</td>
                    <td className="px-4 py-3 text-slate-700">{r.maxPrice}</td>
                    <td className="px-4 py-3 font-extrabold text-[#14532D]">{r.modalPrice}</td>
                    <td className="px-4 py-3">
                      {r.trend === "up" && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <TrendingUp className="h-4 w-4" /> {isMr ? "तेजी" : "Up"}
                        </span>
                      )}
                      {r.trend === "steady" && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                          <Minus className="h-4 w-4" /> {isMr ? "स्थिर" : "Steady"}
                        </span>
                      )}
                      {r.trend === "down" && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                          <TrendingDown className="h-4 w-4" /> {isMr ? "घट" : "Soft"}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 4. JOBS & SCHOLARSHIPS */}
      {activeTab === "jobs" && (
        <section className="rounded-3xl border border-emerald-900/15 bg-white/40 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#14532D] sm:text-2xl">
              {isMr ? "स्थानिक नोकरी, स्पर्धा परीक्षा व शिष्यवृत्ती" : "Local Jobs, Exams & Scholarships"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {(["ALL", "JOB", "EXAM", "SCHOLARSHIP"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setJobFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    jobFilter === cat
                      ? "bg-[#14532D] text-white"
                      : "border border-slate-200 bg-white/70 text-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredJobs.map((j) => (
              <div
                key={j.id}
                className="flex flex-col justify-between rounded-2xl border border-emerald-900/15 bg-white/60 p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                      {j.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {isMr ? "अंतिम मुदत:" : "Deadline:"} {j.deadline}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#14532D]">
                    {pick(j.titleMr, j.titleEn)}
                  </h3>
                  <p className="text-xs font-semibold text-slate-700">
                    {pick(j.orgMr, j.orgEn)}
                  </p>
                  <p className="text-xs text-slate-600">
                    {pick(j.eligibilityMr, j.eligibilityEn)}
                  </p>
                </div>

                <a
                  href={j.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:underline"
                >
                  {isMr ? "अधिकृत पोर्टल पहा" : "Visit Official Portal"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. FESTIVAL & YATRA CALENDAR */}
      {activeTab === "yatra" && (
        <section className="rounded-3xl border border-emerald-900/15 bg-white/40 p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-extrabold text-[#14532D] sm:text-2xl">
            {isMr ? "अकोले तालुका यात्रा, महोत्सव व ग्रामसभा दिनदर्शिका" : "Akole Festival, Yatra & Gramsabha Calendar"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {FESTIVAL_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-emerald-900/15 bg-white/60 p-5 space-y-2"
              >
                <span className="inline-block rounded-full bg-[#14532D] px-3 py-0.5 text-[11px] font-bold text-amber-300">
                  {pick(ev.monthMr, ev.monthEn)}
                </span>
                <h3 className="text-lg font-extrabold text-[#14532D]">
                  {pick(ev.nameMr, ev.nameEn)}
                </h3>
                <p className="text-xs font-semibold text-[#D97706] flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {pick(ev.locationMr, ev.locationEn)}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pick(ev.descMr, ev.descEn)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. 7/12 & SCHEME ELIGIBILITY HELPER */}
      {activeTab === "schemes" && (
        <section className="rounded-3xl border border-emerald-900/15 bg-white/40 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-[#14532D] sm:text-2xl">
              {isMr ? "शासकीय योजना व ७/१२ दाखले पात्रता मार्गदर्शक" : "Scheme & 7/12 Document Eligibility Helper"}
            </h2>
            <p className="text-xs text-slate-600 sm:text-sm">
              {isMr
                ? "योजना निवडा आणि सेतू केंद्रावर जाण्यापूर्वी आवश्यक कागदपत्रे तपासा"
                : "Select a scheme or certificate to check eligibility and required documents before visiting Setu"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCHEME_GUIDES.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedScheme(s.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  selectedScheme === s.id
                    ? "bg-[#D97706] text-white shadow"
                    : "border border-amber-500/30 bg-white/60 text-slate-800 hover:bg-white"
                }`}
              >
                {pick(s.nameMr, s.nameEn)}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-900/15 bg-white/65 p-6 space-y-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#14532D]">
                  {pick(currentScheme.nameMr, currentScheme.nameEn)}
                </h3>
                <p className="text-xs font-semibold text-slate-600">
                  {pick(currentScheme.deptMr, currentScheme.deptEn)}
                </p>
              </div>
              <a
                href={currentScheme.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
              >
                {isMr ? "अधिकृत पोर्टल" : "Official Portal"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#D97706]">
                  {isMr ? "पात्रता निकष" : "Eligibility Criteria"}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {(isMr ? currentScheme.eligibilityMr : currentScheme.eligibilityEn).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#14532D]">
                  {isMr ? "आवश्यक कागदपत्रे" : "Required Documents"}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {(isMr ? currentScheme.documentsMr : currentScheme.documentsEn).map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <FileCheck2 className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
