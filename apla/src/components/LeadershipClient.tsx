"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  Phone,
  IndianRupee
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface RepresentativeItem {
  id: string;
  nameEn: string;
  nameMr: string;
  designationEn: string;
  designationMr: string;
  constituencyEn: string;
  constituencyMr: string;
  partyOrBodyEn: string;
  partyOrBodyMr: string;
  bioEn: string;
  bioMr: string;
  photoUrl: string;
  phone: string | null;
  isMla: boolean;
}

interface WorkItem {
  id: string;
  titleEn: string;
  titleMr: string;
  villageEn: string;
  villageMr: string;
  circleName: string;
  category: string;
  status: string;
  budgetEn: string;
  budgetMr: string;
  descriptionEn: string;
  descriptionMr: string;
  progressPercent: number;
  sanctionedYear: string;
}

export default function LeadershipClient({
  representatives,
  works,
  circles
}: {
  representatives: RepresentativeItem[];
  works: WorkItem[];
  circles: { nameEn: string; nameMr: string }[];
}) {
  const { t, pick } = useLanguage();
  const [circleFilter, setCircleFilter] = useState("ALL");
  const [catFilter, setCatFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredWorks = useMemo(() => {
    return works.filter((w) => {
      if (circleFilter !== "ALL" && w.circleName !== circleFilter) return false;
      if (catFilter !== "ALL" && w.category !== catFilter) return false;
      if (statusFilter !== "ALL" && w.status !== statusFilter) return false;
      return true;
    });
  }, [works, circleFilter, catFilter, statusFilter]);

  const catMap = t.leadershipPage.categories as Record<string, string>;
  const statusMap = t.leadershipPage.statuses as Record<string, string>;

  const statusBadge = (status: string) => {
    if (status === "COMPLETED") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-[#14532D]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {statusMap[status]}
        </span>
      );
    }
    if (status === "IN_PROGRESS") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800">
          <Clock className="h-3.5 w-3.5" />
          {statusMap[status]}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-[11px] font-bold text-sky-800">
        <FileCheck2 className="h-3.5 w-3.5" />
        {statusMap[status] || status}
      </span>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <h1 className="text-3xl font-extrabold text-[#14532D] sm:text-4xl">
          {t.leadershipPage.title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          {t.leadershipPage.subtitle}
        </p>
      </div>

      {/* Representatives Grid */}
      <section className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.leadershipPage.representativesTitle}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {representatives.map((rep) => (
            <div
              key={rep.id}
              className={`flex flex-col sm:flex-row gap-5 rounded-2xl border p-5 bg-white shadow-sm ${
                rep.isMla ? "border-amber-400/70 ring-1 ring-amber-400/30" : "border-slate-200"
              }`}
            >
              <img
                src={rep.photoUrl}
                alt={pick(rep.nameMr, rep.nameEn)}
                className="h-28 w-28 shrink-0 rounded-2xl object-cover border border-slate-200"
              />
              <div className="space-y-1.5">
                <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#14532D]">
                  {pick(rep.constituencyMr, rep.constituencyEn)}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {pick(rep.nameMr, rep.nameEn)}
                </h3>
                <p className="text-xs font-bold text-[#D97706]">
                  {pick(rep.designationMr, rep.designationEn)}
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  {pick(rep.bioMr, rep.bioEn)}
                </p>
                {rep.phone && (
                  <a
                    href={`tel:${rep.phone}`}
                    className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#14532D] hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {rep.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Development Work Tracker */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-xl font-extrabold text-[#14532D]">
            {t.leadershipPage.trackerTitle} ({filteredWorks.length})
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <select
              value={circleFilter}
              onChange={(e) => setCircleFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="ALL">{t.leadershipPage.allCircles}</option>
              {circles.map((c) => (
                <option key={c.nameEn} value={c.nameEn}>
                  {pick(c.nameMr, c.nameEn)}
                </option>
              ))}
            </select>

            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="ALL">{t.leadershipPage.allCategories}</option>
              {Object.entries(catMap).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="ALL">{t.leadershipPage.allStatuses}</option>
              {Object.entries(statusMap).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredWorks.map((w) => (
            <div
              key={w.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                  {catMap[w.category] || w.category}
                </span>
                {statusBadge(w.status)}
              </div>

              <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                {pick(w.titleMr, w.titleEn)}
              </h3>

              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                {pick(w.descriptionMr, w.descriptionEn)}
              </p>

              <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                <div>
                  <span className="text-slate-400 block">
                    {t.leadershipPage.village}
                  </span>
                  <span className="font-bold text-slate-800 inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#D97706]" />
                    {pick(w.villageMr, w.villageEn)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">
                    {t.leadershipPage.budget}
                  </span>
                  <span className="font-bold text-[#14532D] inline-flex items-center gap-0.5">
                    <IndianRupee className="h-3 w-3" />
                    {pick(w.budgetMr, w.budgetEn).replace("₹", "").trim()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">
                    {t.leadershipPage.year}
                  </span>
                  <span className="font-bold text-slate-800">
                    {w.sanctionedYear}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-500">
                  <span>{t.leadershipPage.progress}</span>
                  <span>{w.progressPercent}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      w.status === "COMPLETED"
                        ? "bg-[#14532D]"
                        : "bg-[#D97706]"
                    }`}
                    style={{ width: `${w.progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
