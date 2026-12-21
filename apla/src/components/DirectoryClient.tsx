"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  GraduationCap,
  Hotel,
  Search,
  MapPin,
  Phone,
  ExternalLink,
  Award,
  Calendar,
  BookOpen
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface CollegeItem {
  id: string;
  nameEn: string;
  nameMr: string;
  locationEn: string;
  locationMr: string;
  category: string;
  affiliationEn: string;
  affiliationMr: string;
  coursesOffered: string;
  establishedYear: number;
  websiteUrl: string | null;
  isFeatured: boolean;
}

export interface HotelItem {
  id: string;
  nameEn: string;
  nameMr: string;
  areaEn: string;
  areaMr: string;
  type: string;
  specialtyEn: string;
  specialtyMr: string;
  priceRange: string;
  contactPhone: string;
  isSponsor: boolean;
  isFeatured: boolean;
}

export default function DirectoryClient({
  colleges,
  hotels
}: {
  colleges: CollegeItem[];
  hotels: HotelItem[];
}) {
  const { t, pick } = useLanguage();
  const [activeTab, setActiveTab] = useState<"colleges" | "hotels">("colleges");

  // College filters
  const [stream, setStream] = useState("ALL");
  const [collegeSearch, setCollegeSearch] = useState("");

  // Hotel filters
  const [area, setArea] = useState("ALL");
  const [hotelType, setHotelType] = useState("ALL");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab === "hotels" || tab === "colleges") {
      setActiveTab(tab);
    }
  }, []);

  const switchTab = (next: "colleges" | "hotels") => {
    setActiveTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    window.history.replaceState({}, "", url.toString());
  };

  const filteredColleges = useMemo(() => {
    const q = collegeSearch.trim().toLowerCase();
    return colleges.filter((c) => {
      if (stream !== "ALL" && c.category !== stream) return false;
      if (!q) return true;
      return (
        c.nameEn.toLowerCase().includes(q) ||
        c.nameMr.includes(collegeSearch.trim()) ||
        c.coursesOffered.toLowerCase().includes(q) ||
        c.locationEn.toLowerCase().includes(q) ||
        c.locationMr.includes(collegeSearch.trim())
      );
    });
  }, [colleges, stream, collegeSearch]);

  const filteredHotels = useMemo(() => {
    return hotels
      .filter((h) => {
        if (hotelType !== "ALL" && h.type !== hotelType) return false;
        if (area !== "ALL") {
          const q = area.toLowerCase();
          if (!h.areaEn.toLowerCase().includes(q) && !h.areaMr.includes(area)) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => Number(b.isSponsor) - Number(a.isSponsor));
  }, [hotels, area, hotelType]);

  const streamMap = t.directoryPage.streams as Record<string, string>;
  const typeMap = t.directoryPage.types as Record<string, string>;
  const areaMap = t.directoryPage.areas as Record<string, string>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-[#14532D] sm:text-4xl">
          {t.directoryPage.title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          {t.directoryPage.subtitle}
        </p>
      </div>

      {/* Two-Tab Switcher (3D elevated bar) */}
      <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_10px_25px_-10px_rgba(15,23,42,0.12)]">
        <button
          onClick={() => switchTab("colleges")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
            activeTab === "colleges"
              ? "bg-[#14532D] text-white shadow-md"
              : "text-slate-600 hover:bg-emerald-50"
          }`}
        >
          <GraduationCap className="h-4 w-4" />
          {t.directoryPage.collegesTab} ({colleges.length})
        </button>
        <button
          onClick={() => switchTab("hotels")}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
            activeTab === "hotels"
              ? "bg-[#D97706] text-white shadow-md"
              : "text-slate-600 hover:bg-amber-50"
          }`}
        >
          <Hotel className="h-4 w-4" />
          {t.directoryPage.hotelsTab} ({hotels.length})
        </button>
      </div>

      {/* TAB 1: COLLEGES */}
      {activeTab === "colleges" && (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {Object.entries(streamMap).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setStream(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    stream === key
                      ? "bg-[#14532D] text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={collegeSearch}
                onChange={(e) => setCollegeSearch(e.target.value)}
                placeholder={t.directoryPage.searchColleges}
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredColleges.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-[#14532D] border border-emerald-200">
                      {pick(c.affiliationMr, c.affiliationEn)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                      <Calendar className="h-3.5 w-3.5" />
                      {t.directoryPage.estd} {c.establishedYear}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold text-slate-900">
                    {pick(c.nameMr, c.nameEn)}
                  </h2>

                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    {pick(c.locationMr, c.locationEn)}
                  </p>

                  <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
                    <p className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-[#14532D]" />
                      {t.directoryPage.courses}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-700 leading-relaxed">
                      {c.coursesOffered}
                    </p>
                  </div>
                </div>

                {c.websiteUrl && (
                  <div>
                    <a
                      href={c.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white shadow hover:bg-emerald-800 transition"
                    >
                      {t.directoryPage.visitSite}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: HOTELS, RESORTS & DINING */}
      {activeTab === "hotels" && (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {Object.entries(areaMap).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setArea(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    area === key
                      ? "bg-[#D97706] text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <select
              value={hotelType}
              onChange={(e) => setHotelType(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800"
            >
              {Object.entries(typeMap).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredHotels.map((h) => (
              <div
                key={h.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl space-y-4 ${
                  h.isSponsor
                    ? "border-2 border-amber-400 bg-gradient-to-b from-amber-50/70 to-white shadow-[0_16px_36px_-12px_rgba(217,119,6,0.28)]"
                    : "border-slate-200 bg-white shadow-[0_12px_30px_-12px_rgba(15,23,42,0.14)]"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                      {typeMap[h.type] || h.type}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-[#14532D]">
                      {h.priceRange}
                    </span>
                  </div>

                  {h.isSponsor && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-3 py-0.5 text-[11px] font-bold text-white shadow-sm">
                      <Award className="h-3 w-3" />
                      {t.directoryPage.featuredPartner}
                    </span>
                  )}

                  <h2 className="text-lg font-extrabold text-slate-900">
                    {pick(h.nameMr, h.nameEn)}
                  </h2>

                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    {pick(h.areaMr, h.areaEn)}
                  </p>

                  <p className="text-xs leading-relaxed text-slate-600">
                    {pick(h.specialtyMr, h.specialtyEn)}
                  </p>
                </div>

                <a
                  href={`tel:${h.contactPhone}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#14532D] px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-800 transition"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {t.directoryPage.callNow}: {h.contactPhone}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
