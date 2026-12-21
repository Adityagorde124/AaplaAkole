"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CloudSun,
  Droplets,
  Wind,
  Bus,
  Compass,
  Sprout,
  Briefcase,
  CalendarDays,
  FileCheck2,
  ArrowRight
} from "lucide-react";
import type { Lang } from "@/lib/i18n";

interface WeatherPoint {
  nameEn: string;
  nameMr: string;
  tempC: number;
  windKmh: number;
  rainMm: number;
  conditionEn: string;
  conditionMr: string;
}

interface DamStatus {
  id: string;
  nameEn: string;
  nameMr: string;
  capacityTmc: string;
  currentStoragePct: number;
  riverEn: string;
  riverMr: string;
  statusEn: string;
  statusMr: string;
}

export default function WeatherDamsWidget({ lang = "mr" }: { lang?: Lang }) {
  const isMr = lang === "mr";
  const [weather, setWeather] = useState<WeatherPoint[]>([]);
  const [dams, setDams] = useState<DamStatus[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch("/api/weather-dams")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!mounted || !data) return;
        if (Array.isArray(data.weather)) setWeather(data.weather);
        if (Array.isArray(data.dams)) setDams(data.dams);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const quickTools = [
    { href: "/hub?tab=bus", labelMr: "बस वेळापत्रक", labelEn: "ST Bus", icon: <Bus className="h-4 w-4 text-[#D97706]" /> },
    { href: "/hub?tab=trip", labelMr: "सहल नियोजक", labelEn: "Trip Planner", icon: <Compass className="h-4 w-4 text-[#D97706]" /> },
    { href: "/hub?tab=apmc", labelMr: "बाजार भाव", labelEn: "APMC Rates", icon: <Sprout className="h-4 w-4 text-[#D97706]" /> },
    { href: "/hub?tab=jobs", labelMr: "नोकरी व परीक्षा", labelEn: "Jobs & Exams", icon: <Briefcase className="h-4 w-4 text-[#D97706]" /> },
    { href: "/hub?tab=yatra", labelMr: "यात्रा दिनदर्शिका", labelEn: "Yatra Calendar", icon: <CalendarDays className="h-4 w-4 text-[#D97706]" /> },
    { href: "/hub?tab=schemes", labelMr: "योजना व ७/१२", labelEn: "Schemes & 7/12", icon: <FileCheck2 className="h-4 w-4 text-[#D97706]" /> }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Live Weather & Dam Levels */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Weather */}
        <div className="lg:col-span-6 rounded-3xl border border-emerald-900/15 bg-white/35 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-lg font-extrabold text-[#14532D] sm:text-xl">
              <CloudSun className="h-5 w-5 text-[#D97706]" />
              {isMr ? "सह्याद्री थेट हवामान" : "Live Sahyadri Weather"}
            </h2>
            <span className="text-[11px] font-bold text-slate-500">
              {isMr ? "अकोले व भंडारदरा" : "Akole & Bhandardara"}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {weather.length === 0 ? (
              <div className="col-span-2 h-24 animate-pulse rounded-2xl bg-white/40" />
            ) : (
              weather.map((w) => (
                <div
                  key={w.nameEn}
                  className="rounded-2xl border border-emerald-900/15 bg-white/55 p-4 space-y-1.5"
                >
                  <p className="text-xs font-bold text-[#D97706]">
                    {isMr ? w.nameMr : w.nameEn}
                  </p>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-extrabold text-[#14532D]">
                      {w.tempC}°C
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {isMr ? w.conditionMr : w.conditionEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-600 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Wind className="h-3 w-3" /> {w.windKmh} km/h
                    </span>
                    <span>
                      {isMr ? "पाऊस:" : "Rain:"} {w.rainMm} mm
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Dams */}
        <div className="lg:col-span-6 rounded-3xl border border-emerald-900/15 bg-white/35 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-lg font-extrabold text-[#14532D] sm:text-xl">
              <Droplets className="h-5 w-5 text-[#D97706]" />
              {isMr ? "धरण पाणीसाठा स्थिती" : "Dam Water Storage"}
            </h2>
            <span className="text-[11px] font-bold text-slate-500">
              {isMr ? "प्रवरा खोरे" : "Pravara Basin"}
            </span>
          </div>

          <div className="space-y-3">
            {dams.map((dam) => (
              <div
                key={dam.id}
                className="rounded-2xl border border-emerald-900/15 bg-white/55 p-4 space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-extrabold text-[#14532D]">
                    {isMr ? dam.nameMr : dam.nameEn}
                  </span>
                  <span className="font-extrabold text-[#D97706]">
                    {dam.currentStoragePct}% ({dam.capacityTmc})
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#14532D] to-emerald-500"
                    style={{ width: `${dam.currentStoragePct}%` }}
                  />
                </div>
                <p className="text-[11px] font-semibold text-slate-600">
                  {isMr ? dam.riverMr : dam.riverEn} • {isMr ? dam.statusMr : dam.statusEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Taluka Utility Hub Quick Strip */}
      <div className="rounded-3xl border border-emerald-900/15 bg-white/35 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#14532D]">
            {isMr ? "अकोले तालुका सुविधा कक्ष" : "Akole Taluka Quick Tools"}
          </p>
          <Link
            href="/hub"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] hover:underline"
          >
            {isMr ? "सर्व सुविधा पहा" : "Open Utility Hub"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {quickTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white/55 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#14532D] hover:bg-white"
            >
              {tool.icon}
              <span>{isMr ? tool.labelMr : tool.labelEn}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
