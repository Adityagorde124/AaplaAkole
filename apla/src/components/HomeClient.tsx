"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Mountain,
  Droplets,
  Building2,
  Landmark,
  ArrowRight,
  Phone,
  Bell,
  Award,
  Sparkles,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Hotel,
  ExternalLink
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import AkoleNewsSection from "@/components/AkoleNewsSection";
import WeatherDamsWidget from "@/components/WeatherDamsWidget";
import NewsletterSubscribeBox from "@/components/NewsletterSubscribeBox";

interface HomePlace {
  id: string;
  slug: string;
  nameEn: string;
  nameMr: string;
  category: string;
  shortDescEn: string;
  shortDescMr: string;
  elevation: string | null;
  distanceAkole: string;
  imageUrl: string;
}

interface HomeMla {
  id: string;
  nameEn: string;
  nameMr: string;
  designationEn: string;
  designationMr: string;
  constituencyEn: string;
  constituencyMr: string;
  bioEn: string;
  bioMr: string;
  visionEn: string | null;
  visionMr: string | null;
  photoUrl: string;
}

interface HomeNotice {
  id: string;
  titleEn: string;
  titleMr: string;
  contentEn: string;
  contentMr: string;
  category: string;
  isUrgent: boolean;
}

interface HomeSponsor {
  id: string;
  nameEn: string;
  nameMr: string;
  taglineEn: string;
  taglineMr: string;
  tier: string;
  websiteUrl: string | null;
  contactPhone: string | null;
}

interface SearchResults {
  places: { id: string; slug: string; nameEn: string; nameMr: string }[];
  villages: {
    id: string;
    nameEn: string;
    nameMr: string;
    circle: { nameEn: string; nameMr: string };
  }[];
  services: { id: string; slug: string; titleEn: string; titleMr: string }[];
}

interface HomeCollege {
  id: string;
  nameEn: string;
  nameMr: string;
  locationEn: string;
  locationMr: string;
  affiliationEn: string;
  affiliationMr: string;
  establishedYear: number;
}

interface HomeHotel {
  id: string;
  nameEn: string;
  nameMr: string;
  areaEn: string;
  areaMr: string;
  priceRange: string;
  contactPhone: string;
  isSponsor: boolean;
}

interface HomeClientProps {
  places: HomePlace[];
  temples: HomePlace[];
  featuredColleges: HomeCollege[];
  featuredHotels: HomeHotel[];
  mla: HomeMla | null;
  workStats: { total: number; completed: number; inProgress: number };
  notices: HomeNotice[];
  sponsors: HomeSponsor[];
}

export default function HomeClient({
  places,
  temples,
  featuredColleges,
  featuredHotels,
  mla,
  workStats,
  notices,
  sponsors
}: HomeClientProps) {
  const { lang, t, pick } = useLanguage();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setResults(null);
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(query.trim())}`
      );
      if (res.ok) {
        const data = await res.json();
        setResults(data);
      }
    } finally {
      setSearching(false);
    }
  };

  const chiefPatrons = sponsors.filter((s) => s.tier === "CHIEF_PATRON");
  const associates = sponsors.filter((s) => s.tier === "ASSOCIATE");
  const institutional = sponsors.filter((s) => s.tier === "INSTITUTIONAL");

  return (
    <div className="space-y-14 pb-16">
      {/* 1. Urgent Notices Ticker */}
      {notices.length > 0 && (
        <div className="bg-[#14532D] text-white border-b border-amber-500/30">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#D97706] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
              <Bell className="h-3 w-3" />
              {t.notices.urgentBadge}
            </span>
            <div className="relative flex-1 overflow-hidden">
              <div className="animate-ticker gap-12 text-xs sm:text-sm font-medium text-emerald-50">
                {[...notices, ...notices].map((n, idx) => (
                  <span key={`${n.id}-${idx}`} className="whitespace-nowrap">
                    • {pick(n.titleMr, n.titleEn)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-900/15 bg-transparent px-6 py-12 text-slate-900 sm:px-10 sm:py-16 lg:px-14">
          <div className="relative z-10 max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-3.5 py-1 text-xs font-bold text-[#9a3412]">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              {t.hero.badge}
            </span>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#14532D] sm:text-4xl lg:text-5xl">
              {t.hero.title}
            </h1>

            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {t.hero.subtitle}
            </p>

            {/* Quick Search Bar */}
            <form
              onSubmit={handleSearch}
              className="relative flex flex-col gap-2 sm:flex-row sm:items-center pt-1"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full rounded-xl border border-white/20 bg-white/95 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
              <button
                type="submit"
                disabled={searching}
                className="rounded-xl bg-[#D97706] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-amber-600 disabled:opacity-70"
              >
                {t.hero.searchBtn}
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {results && (
              <div className="rounded-2xl border border-emerald-800/30 bg-white p-4 text-slate-800 shadow-xl space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Search Results</span>
                  <button
                    onClick={() => setResults(null)}
                    className="text-amber-700 hover:underline"
                  >
                    Close
                  </button>
                </div>
                {results.places.length === 0 &&
                  results.villages.length === 0 &&
                  results.services.length === 0 ? (
                  <p className="text-sm text-slate-500">No matching records found.</p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-3 text-sm">
                    {results.places.map((p) => (
                      <Link
                        key={p.id}
                        href={`/places/${p.slug}`}
                        className="rounded-lg border border-slate-200 p-2.5 hover:bg-emerald-50"
                      >
                        <p className="font-bold text-[#14532D]">
                          {pick(p.nameMr, p.nameEn)}
                        </p>
                        <p className="text-xs text-slate-500">{t.nav.places}</p>
                      </Link>
                    ))}
                    {results.villages.map((v) => (
                      <Link
                        key={v.id}
                        href="/tahsil"
                        className="rounded-lg border border-slate-200 p-2.5 hover:bg-emerald-50"
                      >
                        <p className="font-bold text-[#14532D]">
                          {pick(v.nameMr, v.nameEn)}
                        </p>
                        <p className="text-xs text-slate-500">
                          {pick(v.circle.nameMr, v.circle.nameEn)}
                        </p>
                      </Link>
                    ))}
                    {results.services.map((s) => (
                      <Link
                        key={s.id}
                        href="/tahsil"
                        className="rounded-lg border border-slate-200 p-2.5 hover:bg-emerald-50"
                      >
                        <p className="font-bold text-[#14532D]">
                          {pick(s.titleMr, s.titleEn)}
                        </p>
                        <p className="text-xs text-slate-500">Setu / Tahsil</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/places"
                className="inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-emerald-800 transition"
              >
                {t.hero.explorePlaces}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/citizen-desk"
                className="inline-flex items-center gap-2 rounded-xl border border-[#14532D]/30 bg-white/40 px-5 py-2.5 text-sm font-bold text-[#14532D] hover:bg-white/70 transition"
              >
                {t.hero.fileGrievance}
              </Link>
              <a
                href="https://akole-tourism-38n3-fdey8qkn0-sherians.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-amber-600 transition"
              >
                {t.hero.tourismPortal}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 4 Live KPI Cards (Transparent Glassmorphic) */}
          <div className="relative z-10 mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-emerald-900/15 bg-white/30 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <Building2 className="h-5 w-5 text-[#D97706]" />
              <p className="mt-2 text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.hero.kpis.villagesVal}
              </p>
              <p className="text-xs text-slate-600">
                {t.hero.kpis.villagesLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-900/15 bg-white/30 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <Landmark className="h-5 w-5 text-[#D97706]" />
              <p className="mt-2 text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.hero.kpis.circlesVal}
              </p>
              <p className="text-xs text-slate-600">
                {t.hero.kpis.circlesLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-900/15 bg-white/30 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <Mountain className="h-5 w-5 text-[#D97706]" />
              <p className="mt-2 text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.hero.kpis.kalsubaiVal}
              </p>
              <p className="text-xs text-slate-600">
                {t.hero.kpis.kalsubaiLabel}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-900/15 bg-white/30 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <Droplets className="h-5 w-5 text-[#D97706]" />
              <p className="mt-2 text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.hero.kpis.damsVal}
              </p>
              <p className="text-xs text-slate-600">
                {t.hero.kpis.damsLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Aamdar (MLA) & Leadership Spotlight Card */}
      {mla && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-emerald-900/15 bg-white/30 shadow-sm">
            <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-4 border-amber-500/30 shadow-md">
                  <img
                    src={mla.photoUrl}
                    alt={pick(mla.nameMr, mla.nameEn)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  {t.mlaSpotlight.constituency}
                </span>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D97706]">
                  <Award className="h-4 w-4" />
                  {t.mlaSpotlight.badge}
                </span>
                <div>
                  <h2 className="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                    {pick(mla.nameMr, mla.nameEn)}
                  </h2>
                  <p className="text-sm font-semibold text-slate-600">
                    {pick(mla.designationMr, mla.designationEn)}
                  </p>
                </div>

                {(mla.visionEn || mla.visionMr) && (
                  <div className="rounded-2xl border-l-4 border-[#D97706] bg-amber-50/70 p-4">
                    <p className="text-xs font-bold uppercase text-amber-800">
                      {t.mlaSpotlight.visionLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      “{pick(mla.visionMr || mla.bioMr, mla.visionEn || mla.bioEn)}”
                    </p>
                  </div>
                )}

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <FileText className="h-3.5 w-3.5 text-[#14532D]" />
                      {t.mlaSpotlight.sanctioned}
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-slate-900">
                      {workStats.total}
                    </p>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 p-3 border border-emerald-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {t.mlaSpotlight.completed}
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-[#14532D]">
                      {workStats.completed}
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-3 border border-amber-200/70">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                      <Clock className="h-3.5 w-3.5" />
                      {t.mlaSpotlight.inProgress}
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-[#D97706]">
                      {workStats.inProgress}
                    </p>
                  </div>
                </div>

                <div>
                  <Link
                    href="/leadership"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-800 transition"
                  >
                    {t.mlaSpotlight.viewTracker}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Featured Famous Places Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
              {t.featuredPlaces.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {t.featuredPlaces.subtitle}
            </p>
          </div>
          <Link
            href="/places"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] hover:underline"
          >
            {t.featuredPlaces.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <Link
              key={place.id}
              href={`/places/${place.slug}`}
              className="group overflow-hidden rounded-2xl border border-emerald-900/15 bg-white/35 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/60"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                <img
                  src={place.imageUrl}
                  alt={pick(place.nameMr, place.nameEn)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {place.elevation && (
                  <span className="absolute right-3 top-3 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-sm">
                    {place.elevation}
                  </span>
                )}
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-lg font-bold text-[#14532D] group-hover:text-[#D97706] transition-colors">
                  {pick(place.nameMr, place.nameEn)}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2">
                  {pick(place.shortDescMr, place.shortDescEn)}
                </p>
                <div className="flex items-center justify-between pt-2 text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    {t.placesPage.fromAkole}: {place.distanceAkole}
                  </span>
                  <span className="text-[#14532D] font-bold">
                    {t.featuredPlaces.explore} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4B. Sacred Temples of Akole */}
      {temples.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.sacredTemples.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t.sacredTemples.subtitle}
              </p>
            </div>
            <Link
              href="/places?category=ANCIENT_TEMPLES"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] hover:underline"
            >
              {t.sacredTemples.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {temples.map((temple) => (
              <Link
                key={temple.id}
                href={`/places/${temple.slug}`}
                className="group overflow-hidden rounded-2xl border border-amber-200/70 bg-gradient-to-b from-amber-50/40 to-white shadow-[0_10px_25px_-10px_rgba(217,119,6,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative h-36 w-full overflow-hidden bg-slate-200">
                  <img
                    src={temple.imageUrl}
                    alt={pick(temple.nameMr, temple.nameEn)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 space-y-1">
                  <h3 className="text-sm font-extrabold text-[#14532D] group-hover:text-[#D97706] line-clamp-2">
                    {pick(temple.nameMr, temple.nameEn)}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {t.placesPage.fromAkole}: {temple.distanceAkole}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4C. Featured Colleges & Hospitality */}
      {(featuredColleges.length > 0 || featuredHotels.length > 0) && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.featuredDirectory.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t.featuredDirectory.subtitle}
              </p>
            </div>
            <Link
              href="/directory"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-800 transition self-start sm:self-auto"
            >
              {t.featuredDirectory.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Colleges Preview */}
            <div className="rounded-3xl border border-emerald-900/15 bg-white/30 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-[#14532D]">
                  <GraduationCap className="h-5 w-5 text-[#D97706]" />
                  {t.featuredDirectory.collegesLabel}
                </h3>
                <Link
                  href="/directory?tab=colleges"
                  className="text-xs font-bold text-[#D97706] hover:underline"
                >
                  {t.featuredDirectory.viewAll} →
                </Link>
              </div>
              <div className="space-y-3">
                {featuredColleges.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 transition hover:border-emerald-300 hover:bg-emerald-50/30"
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {pick(c.nameMr, c.nameEn)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {pick(c.locationMr, c.locationEn)} • {pick(c.affiliationMr, c.affiliationEn)} ({c.establishedYear})
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hotels & Resorts Preview */}
            <div className="rounded-3xl border border-emerald-900/15 bg-white/30 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-[#14532D]">
                  <Hotel className="h-5 w-5 text-[#D97706]" />
                  {t.featuredDirectory.hotelsLabel}
                </h3>
                <Link
                  href="/directory?tab=hotels"
                  className="text-xs font-bold text-[#D97706] hover:underline"
                >
                  {t.featuredDirectory.viewAll} →
                </Link>
              </div>
              <div className="space-y-3">
                {featuredHotels.map((h) => (
                  <div
                    key={h.id}
                    className={`rounded-2xl border p-3.5 transition ${h.isSponsor
                        ? "border-amber-300 bg-gradient-to-r from-amber-50/80 to-white shadow-sm"
                        : "border-slate-100 bg-slate-50/80"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">
                        {pick(h.nameMr, h.nameEn)}
                      </p>
                      {h.isSponsor && (
                        <span className="shrink-0 rounded-full bg-[#D97706] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                          {t.featuredDirectory.sponsoredBadge}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-slate-600">
                      <span>
                        {pick(h.areaMr, h.areaEn)} • {h.priceRange}
                      </span>
                      <a
                        href={`tel:${h.contactPhone}`}
                        className="font-bold text-[#14532D] hover:underline"
                      >
                        {h.contactPhone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. Tahsil Quick-Access & Urgent Notices + Emergency Contacts */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-emerald-900/15 bg-white/30 p-6 shadow-sm space-y-4">
            <h2 className="text-xl font-extrabold text-[#14532D]">
              {t.notices.title}
            </h2>
            <div className="space-y-3">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className={`rounded-2xl border p-4 ${n.isUrgent
                      ? "border-amber-300 bg-amber-50/70"
                      : "border-slate-200 bg-slate-50/70"
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {pick(n.titleMr, n.titleEn)}
                    </h3>
                    {n.isUrgent && (
                      <span className="shrink-0 rounded-full bg-[#D97706] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        URGENT
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                    {pick(n.contentMr, n.contentEn)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#14532D] p-6 text-white shadow-lg space-y-4">
            <h2 className="text-xl font-extrabold text-amber-300">
              {t.notices.emergencyTitle}
            </h2>
            <div className="space-y-2.5">
              {t.notices.contacts.map((c) => (
                <a
                  key={c.label}
                  href={`tel:${c.phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm transition hover:bg-white/20"
                >
                  <span className="font-medium text-emerald-50">{c.label}</span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-amber-300">
                    <Phone className="h-3.5 w-3.5" />
                    {c.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Akole Live Weather, Dam Levels & Utility Hub */}
      <WeatherDamsWidget lang={lang} />

      {/* Akole Taluka Live News */}
      <AkoleNewsSection lang={lang} />

      {/* Newsletter Email Subscription */}
      <NewsletterSubscribeBox lang={lang} />

      {/* 6. Sponsorship & Partners Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-amber-500/25 bg-transparent p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
                {t.sponsors.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t.sponsors.subtitle}
              </p>
            </div>
            <Link
              href="/citizen-desk"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D97706] px-4 py-2 text-xs font-bold text-[#D97706] hover:bg-amber-50 transition"
            >
              {t.sponsors.becomeSponsor}
            </Link>
          </div>

          {chiefPatrons.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                {t.sponsors.tiers.CHIEF_PATRON}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {chiefPatrons.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border-2 border-amber-400/60 bg-white p-5 shadow-md"
                  >
                    <h3 className="text-lg font-extrabold text-[#14532D]">
                      {pick(s.nameMr, s.nameEn)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {pick(s.taglineMr, s.taglineEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {associates.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.sponsors.tiers.ASSOCIATE}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {associates.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <h3 className="font-bold text-slate-900">
                      {pick(s.nameMr, s.nameEn)}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {pick(s.taglineMr, s.taglineEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {institutional.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.sponsors.tiers.INSTITUTIONAL}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {institutional.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <h3 className="text-sm font-bold text-[#14532D]">
                      {pick(s.nameMr, s.nameEn)}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {pick(s.taglineMr, s.taglineEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
