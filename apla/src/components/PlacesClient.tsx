"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, List, Map as MapIcon, Mountain, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import DynamicMap from "@/components/DynamicMap";

export interface PlaceItem {
  id: string;
  slug: string;
  nameEn: string;
  nameMr: string;
  category: string;
  shortDescEn: string;
  shortDescMr: string;
  elevation: string | null;
  distanceAkole: string;
  distancePune: string;
  distanceMumbai: string;
  bestSeasonEn: string;
  bestSeasonMr: string;
  difficulty: string | null;
  latitude: number;
  longitude: number;
  imageUrl: string;
}

const CATEGORIES = [
  "ALL",
  "FORTS_PEAKS",
  "DAMS_WATERFALLS",
  "ANCIENT_TEMPLES",
  "CULTURE_HERITAGE"
] as const;

export default function PlacesClient({ places }: { places: PlaceItem[] }) {
  const { t, pick } = useLanguage();
  const [category, setCategory] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "ANCIENT_TEMPLE" || cat === "ANCIENT_TEMPLES") {
      setCategory("ANCIENT_TEMPLES");
    } else if (cat && CATEGORIES.includes(cat as (typeof CATEGORIES)[number])) {
      setCategory(cat);
    }
  }, []);

  const filtered = useMemo(() => {
    if (category === "ALL") return places;
    if (category === "ANCIENT_TEMPLES") {
      return places.filter(
        (p) => p.category === "ANCIENT_TEMPLES" || p.category === "ANCIENT_TEMPLE"
      );
    }
    return places.filter((p) => p.category === category);
  }, [places, category]);

  const catLabel = (cat: string) => {
    const normalized = cat === "ANCIENT_TEMPLE" ? "ANCIENT_TEMPLES" : cat;
    const map = t.placesPage.categories as Record<string, string>;
    return map[normalized] || cat;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-[#14532D] sm:text-4xl">
            {t.placesPage.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
            {t.placesPage.subtitle}
          </p>
        </div>

        {/* View Toggle + External Tourism Portal */}
        <div className="flex flex-wrap items-center gap-3 self-start">
          <a
            href="https://akole-tourism-38n3-fdey8qkn0-sherians.vercel.app/admin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-amber-600 transition"
          >
            {t.hero.tourismPortal}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          <button
            onClick={() => setViewMode("list")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              viewMode === "list"
                ? "bg-[#14532D] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <List className="h-4 w-4" />
            {t.placesPage.listView}
          </button>
          <button
            onClick={() => setViewMode("map")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              viewMode === "map"
                ? "bg-[#14532D] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <MapIcon className="h-4 w-4" />
            {t.placesPage.mapView}
          </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              category === cat
                ? "bg-[#D97706] text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-amber-50"
            }`}
          >
            {catLabel(cat)}
          </button>
        ))}
      </div>

      {/* Content */}
      {viewMode === "map" ? (
        <DynamicMap places={filtered} heightClass="h-[520px]" />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((place) => (
            <Link
              key={place.id}
              href={`/places/${place.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-52 w-full overflow-hidden bg-slate-200">
                <img
                  src={place.imageUrl}
                  alt={pick(place.nameMr, place.nameEn)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#14532D]/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  {catLabel(place.category)}
                </span>
                {place.elevation && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                    <Mountain className="h-3 w-3" />
                    {place.elevation}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                <div className="space-y-1.5">
                  <h2 className="text-lg font-extrabold text-[#14532D] group-hover:text-[#D97706] transition-colors">
                    {pick(place.nameMr, place.nameEn)}
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {pick(place.shortDescMr, place.shortDescEn)}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    {t.placesPage.bestSeason}: {pick(place.bestSeasonMr, place.bestSeasonEn)}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    {t.placesPage.fromAkole}: {place.distanceAkole}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#14532D]">
                    {t.featuredPlaces.explore}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
