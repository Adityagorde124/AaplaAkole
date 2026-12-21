"use client";

import React, { useState } from "react";
import {
  Send,
  Search,
  CheckCircle2,
  Clock,
  ArrowRightCircle,
  AlertCircle
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CircleOption {
  nameEn: string;
  nameMr: string;
}

interface GrievanceRecord {
  id: string;
  ticketId: string;
  citizenName: string;
  mobile: string;
  circleName: string;
  villageName: string | null;
  category: string;
  description: string;
  status: string;
  adminRemarks: string | null;
  createdAt: string;
}

export default function CitizenDeskClient({
  circles
}: {
  circles: CircleOption[];
}) {
  const { t, pick } = useLanguage();

  const [citizenName, setCitizenName] = useState("");
  const [mobile, setMobile] = useState("");
  const [circleName, setCircleName] = useState(circles[0]?.nameEn || "Akole");
  const [villageName, setVillageName] = useState("");
  const [category, setCategory] = useState("ROAD");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [createdTicket, setCreatedTicket] = useState<GrievanceRecord | null>(
    null
  );

  const [trackId, setTrackId] = useState("");
  const [tracked, setTracked] = useState<GrievanceRecord | null>(null);
  const [trackError, setTrackError] = useState("");
  const [tracking, setTracking] = useState(false);

  const catMap = t.citizenDeskPage.categories as Record<string, string>;
  const statusMap = t.citizenDeskPage.statuses as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    setCreatedTicket(null);

    try {
      const res = await fetch("/api/grievances", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          citizenName,
          mobile,
          circleName,
          villageName,
          category,
          description,
          imageUrl
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Failed to submit");
      } else {
        setCreatedTicket(data.grievance);
        setTrackId(data.grievance.ticketId);
        setCitizenName("");
        setMobile("");
        setVillageName("");
        setDescription("");
        setImageUrl("");
      }
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId.trim()) return;
    setTracking(true);
    setTrackError("");
    setTracked(null);

    try {
      const res = await fetch(
        `/api/grievances?ticketId=${encodeURIComponent(trackId.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setTrackError(data.error || "Ticket not found");
      } else {
        setTracked(data.grievance);
      }
    } catch {
      setTrackError("Network error.");
    } finally {
      setTracking(false);
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "RESOLVED":
        return "bg-emerald-100 text-[#14532D] border-emerald-300";
      case "FORWARDED":
        return "bg-sky-100 text-sky-800 border-sky-300";
      case "UNDER_REVIEW":
        return "bg-amber-100 text-amber-800 border-amber-300";
      default:
        return "bg-slate-100 text-slate-800 border-slate-300";
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold text-[#14532D] sm:text-4xl">
          {t.citizenDeskPage.title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          {t.citizenDeskPage.subtitle}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Submit Grievance Form */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#14532D] mb-5">
            {t.citizenDeskPage.submitTitle}
          </h2>

          {createdTicket && (
            <div className="mb-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 space-y-1">
              <div className="flex items-center gap-2 font-bold text-[#14532D]">
                <CheckCircle2 className="h-5 w-5" />
                {t.citizenDeskPage.ticketSuccess}
              </div>
              <p className="text-sm text-slate-700">
                {t.citizenDeskPage.yourTicketId}:{" "}
                <span className="rounded bg-white px-2 py-0.5 font-mono font-extrabold text-[#D97706] border border-amber-300">
                  {createdTicket.ticketId}
                </span>
              </p>
            </div>
          )}

          {submitError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.citizenDeskPage.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.citizenDeskPage.mobileLabel} *
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.citizenDeskPage.circleLabel} *
                </label>
                <select
                  value={circleName}
                  onChange={(e) => setCircleName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                >
                  {circles.map((c) => (
                    <option key={c.nameEn} value={c.nameEn}>
                      {pick(c.nameMr, c.nameEn)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.citizenDeskPage.villageLabel}
                </label>
                <input
                  type="text"
                  value={villageName}
                  onChange={(e) => setVillageName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.citizenDeskPage.categoryLabel} *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                >
                  {Object.entries(catMap).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.citizenDeskPage.imageLabel}
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.citizenDeskPage.descLabel} *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-6 py-3 text-sm font-bold text-white shadow hover:bg-emerald-800 transition disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting
                ? t.citizenDeskPage.submitting
                : t.citizenDeskPage.submitBtn}
            </button>
          </form>
        </div>

        {/* Live Ticket Status Tracker */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-extrabold text-[#14532D]">
              {t.citizenDeskPage.trackTitle}
            </h2>

            <form onSubmit={handleTrack} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  placeholder={t.citizenDeskPage.trackPlaceholder}
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                />
              </div>
              <button
                type="submit"
                disabled={tracking}
                className="rounded-xl bg-[#D97706] px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-600 transition"
              >
                {t.citizenDeskPage.trackBtn}
              </button>
            </form>

            <p className="text-xs text-slate-500">
              Sample IDs: <code className="font-mono font-bold">AKL-2026-1041</code>,{" "}
              <code className="font-mono font-bold">AKL-2026-1042</code>,{" "}
              <code className="font-mono font-bold">AKL-2026-1043</code>
            </p>

            {trackError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {trackError}
              </div>
            )}

            {tracked && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-extrabold text-[#14532D]">
                    {tracked.ticketId}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusColor(
                      tracked.status
                    )}`}
                  >
                    {statusMap[tracked.status] || tracked.status}
                  </span>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <p>
                    <strong>{tracked.citizenName}</strong> • {tracked.circleName}
                    {tracked.villageName ? ` (${tracked.villageName})` : ""}
                  </p>
                  <p className="text-slate-700">{tracked.description}</p>
                </div>

                {tracked.adminRemarks && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs">
                    <p className="font-bold text-amber-900 flex items-center gap-1">
                      <ArrowRightCircle className="h-3.5 w-3.5" />
                      {t.citizenDeskPage.remarks}
                    </p>
                    <p className="mt-1 text-slate-700">{tracked.adminRemarks}</p>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Clock className="h-3 w-3" />
                  {new Date(tracked.createdAt).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
