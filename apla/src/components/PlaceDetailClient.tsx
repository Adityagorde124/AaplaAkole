"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mountain,
  MapPin,
  Calendar,
  Compass,
  ExternalLink
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import DynamicMap from "@/components/DynamicMap";

interface PlaceDetail {
  id: string;
  slug: string;
  nameEn: string;
  nameMr: string;
  category: string;
  shortDescEn: string;
  shortDescMr: string;
  historyEn: string;
  historyMr: string;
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
  galleryUrls: string;
  bookingUrl: string | null;
}

export default function PlaceDetailClient({ place }: { place: PlaceDetail }) {
  const { t, pick } = useLanguage();

  let gallery: string[] = [];
  try {
    gallery = JSON.parse(place.galleryUrls || "[]");
  } catch {
    gallery = [];
  }

  const bookingHref =
    place.bookingUrl ||
    process.env.NEXT_PUBLIC_TOUR_BOOKING_URL ||
    "https://maharashtratourism.gov.in";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/places"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D] hover:text-[#D97706]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.placesPage.backToPlaces}
      </Link>

      {/* Hero Banner */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
        <div className="relative h-72 w-full sm:h-96">
          <img
            src={place.imageUrl}
            alt={pick(place.nameMr, place.nameEn)}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              {pick(place.nameMr, place.nameEn)}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
              {pick(place.shortDescMr, place.shortDescEn)}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 border-b border-slate-200 bg-slate-50 p-5 sm:grid-cols-5">
          {place.elevation && (
            <div>
              <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
                <Mountain className="h-3.5 w-3.5 text-[#D97706]" />
                {t.placesPage.elevation}
              </p>
              <p className="mt-0.5 text-sm font-bold text-slate-900">
                {place.elevation}
              </p>
            </div>
          )}
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
              {t.placesPage.fromAkole}
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {place.distanceAkole}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">
              {t.placesPage.fromPune}
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {place.distancePune}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">
              {t.placesPage.fromMumbai}
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {place.distanceMumbai}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
              <Compass className="h-3.5 w-3.5 text-[#D97706]" />
              {t.placesPage.difficulty}
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {place.difficulty || "Easy"}
            </p>
          </div>
        </div>

        {/* History & Booking */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-xl font-extrabold text-[#14532D]">
              {t.placesPage.historyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {pick(place.historyMr, place.historyEn)}
            </p>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-center gap-3">
              <Calendar className="h-5 w-5 text-[#14532D] shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase text-emerald-800">
                  {t.placesPage.bestSeason}
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  {pick(place.bestSeasonMr, place.bestSeasonEn)}
                </p>
              </div>
            </div>

            {gallery.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                {gallery.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt={`${place.nameEn} ${i + 1}`}
                    className="h-36 w-full rounded-xl object-cover border border-slate-200"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl font-extrabold text-[#14532D]">
              {t.placesPage.locationPin}
            </h2>
            <DynamicMap
              places={[place]}
              center={[place.latitude, place.longitude]}
              zoom={13}
              heightClass="h-[280px]"
            />
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D97706] px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-amber-600 transition"
            >
              {t.placesPage.bookTour}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
