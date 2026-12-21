"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useLanguage } from "@/context/LanguageContext";

export interface MapPlaceItem {
  id: string;
  slug: string;
  nameEn: string;
  nameMr: string;
  category: string;
  shortDescEn: string;
  shortDescMr: string;
  latitude: number;
  longitude: number;
  elevation?: string | null;
}

interface AkoleMapProps {
  places: MapPlaceItem[];
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
}

export default function AkoleMap({
  places,
  center = [19.53, 73.80],
  zoom = 11,
  heightClass = "h-[460px]"
}: AkoleMapProps) {
  const { pick, t } = useLanguage();

  const customIcon = useMemo(
    () =>
      L.divIcon({
        className: "custom-akole-pin",
        html: `<div style="width:28px;height:28px;border-radius:9999px;background:#14532D;border:3px solid #D97706;box-shadow:0 4px 10px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;border-radius:9999px;background:#fff;"></div></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      }),
    []
  );

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-emerald-900/15 shadow-md ${heightClass}`}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {places.map((p) => (
          <Marker
            key={p.id}
            position={[p.latitude, p.longitude]}
            icon={customIcon}
          >
            <Popup>
              <div className="min-w-[180px] space-y-1.5 p-0.5">
                <p className="font-bold text-[#14532D] text-sm">
                  {pick(p.nameMr, p.nameEn)}
                </p>
                {p.elevation && (
                  <p className="text-[11px] font-semibold text-amber-700">
                    {t.placesPage.elevation}: {p.elevation}
                  </p>
                )}
                <p className="text-xs text-slate-600 line-clamp-2">
                  {pick(p.shortDescMr, p.shortDescEn)}
                </p>
                <Link
                  href={`/places/${p.slug}`}
                  className="inline-block rounded bg-[#14532D] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-800"
                >
                  {t.featuredPlaces.explore} →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
