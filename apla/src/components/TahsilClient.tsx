"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Phone,
  Building2,
  UserCheck,
  FileText,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Check
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CircleWithVillages {
  id: string;
  code: string;
  nameEn: string;
  nameMr: string;
  headquarterEn: string;
  headquarterMr: string;
  circleOfficerName: string;
  circleOfficerPhone: string;
  talathiContact: string;
  totalVillages: number;
  totalGrampanchayats: number;
  villages: {
    id: string;
    nameEn: string;
    nameMr: string;
    population: number | null;
    pinCode: string | null;
  }[];
}

interface OfficialItem {
  id: string;
  nameEn: string;
  nameMr: string;
  postEn: string;
  postMr: string;
  departmentEn: string;
  departmentMr: string;
  officeAddressEn: string;
  officeAddressMr: string;
  phone: string;
}

interface ServiceItem {
  id: string;
  slug: string;
  titleEn: string;
  titleMr: string;
  departmentEn: string;
  departmentMr: string;
  feeEn: string;
  feeMr: string;
  processingTimeEn: string;
  processingTimeMr: string;
  documentsEn: string;
  documentsMr: string;
  officialUrl: string;
}

export default function TahsilClient({
  circles,
  officials,
  services
}: {
  circles: CircleWithVillages[];
  officials: OfficialItem[];
  services: ServiceItem[];
}) {
  const { t, pick } = useLanguage();
  const [search, setSearch] = useState("");
  const [openServiceId, setOpenServiceId] = useState<string | null>(
    services[0]?.id || null
  );

  const filteredCircles = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return circles;
    return circles.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(q) ||
        c.nameMr.includes(search.trim()) ||
        c.villages.some(
          (v) =>
            v.nameEn.toLowerCase().includes(q) ||
            v.nameMr.includes(search.trim())
        )
    );
  }, [circles, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div>
        <h1 className="text-3xl font-extrabold text-[#14532D] sm:text-4xl">
          {t.tahsilPage.title}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          {t.tahsilPage.subtitle}
        </p>
      </div>

      {/* 1. 12 Revenue Circles Explorer */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-xl font-extrabold text-slate-900">
            {t.tahsilPage.circlesTitle} ({filteredCircles.length})
          </h2>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.tahsilPage.searchCircle}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCircles.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3 hover:border-emerald-600/40 transition"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#14532D]">
                  {c.code}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {c.totalVillages} {t.tahsilPage.villagesCount} •{" "}
                  {c.totalGrampanchayats} {t.tahsilPage.gpCount}
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900">
                {pick(c.nameMr, c.nameEn)}
              </h3>

              <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">
                    {t.tahsilPage.circleOfficer}:
                  </span>
                  <span className="font-bold text-slate-800">
                    {c.circleOfficerName}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Office:</span>
                  <a
                    href={`tel:${c.circleOfficerPhone}`}
                    className="font-bold text-[#14532D] hover:underline"
                  >
                    {c.circleOfficerPhone}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">
                    {t.tahsilPage.talathiDesk}:
                  </span>
                  <a
                    href={`tel:${c.talathiContact}`}
                    className="font-bold text-[#D97706] hover:underline"
                  >
                    {c.talathiContact}
                  </a>
                </div>
              </div>

              {c.villages.length > 0 && (
                <div className="pt-1">
                  <p className="text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                    {t.tahsilPage.keyVillages}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.villages.map((v) => (
                      <span
                        key={v.id}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {pick(v.nameMr, v.nameEn)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 2. Tahsil Officials Directory */}
      <section className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.tahsilPage.officialsTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {officials.map((off) => (
            <div
              key={off.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#D97706]">
                <UserCheck className="h-4 w-4" />
                {pick(off.postMr, off.postEn)}
              </div>
              <h3 className="text-base font-extrabold text-[#14532D]">
                {pick(off.nameMr, off.nameEn)}
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                {pick(off.departmentMr, off.departmentEn)}
              </p>
              <p className="text-xs text-slate-500 flex items-start gap-1.5 pt-1">
                <Building2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" />
                {pick(off.officeAddressMr, off.officeAddressEn)}
              </p>
              <a
                href={`tel:${off.phone}`}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#14532D] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                {off.phone}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Citizen Services & Setu Document Checklist */}
      <section className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">
          {t.tahsilPage.servicesTitle}
        </h2>
        <div className="space-y-3">
          {services.map((srv) => {
            const isOpen = openServiceId === srv.id;
            let docs: string[] = [];
            try {
              docs = JSON.parse(pick(srv.documentsMr, srv.documentsEn));
            } catch {
              docs = [];
            }

            return (
              <div
                key={srv.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenServiceId(isOpen ? null : srv.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#14532D]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900">
                        {pick(srv.titleMr, srv.titleEn)}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {pick(srv.departmentMr, srv.departmentEn)}
                      </p>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-500 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-5 space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2 text-xs">
                      <div className="rounded-xl bg-white p-3 border border-slate-200">
                        <span className="text-slate-400 block">
                          {t.tahsilPage.fee}
                        </span>
                        <span className="font-bold text-[#14532D] text-sm">
                          {pick(srv.feeMr, srv.feeEn)}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white p-3 border border-slate-200">
                        <span className="text-slate-400 block">
                          {t.tahsilPage.time}
                        </span>
                        <span className="font-bold text-slate-800 text-sm">
                          {pick(srv.processingTimeMr, srv.processingTimeEn)}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500 mb-2">
                        {t.tahsilPage.reqDocs}
                      </p>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {docs.map((doc, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={srv.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
                    >
                      {t.tahsilPage.officialPortal}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
