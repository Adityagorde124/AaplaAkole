"use client";

import React from "react";
import Link from "next/link";
import { Printer, ArrowLeft, Mountain, Phone, MapPin, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import NewsletterSubscribeBox from "@/components/NewsletterSubscribeBox";

interface NewsletterPlace {
  id: string;
  slug: string;
  nameEn: string;
  nameMr: string;
  shortDescEn: string;
  shortDescMr: string;
  historyEn: string;
  historyMr: string;
  distanceAkole: string;
  bestSeasonEn: string;
  bestSeasonMr: string;
  imageUrl: string;
}

interface NewsletterWork {
  id: string;
  titleEn: string;
  titleMr: string;
  villageEn: string;
  villageMr: string;
  circleName: string;
  status: string;
  budgetEn: string;
  budgetMr: string;
  descriptionEn: string;
  descriptionMr: string;
  sanctionedYear: string;
}

interface NewsletterNotice {
  id: string;
  titleEn: string;
  titleMr: string;
  contentEn: string;
  contentMr: string;
  category: string;
  isUrgent: boolean;
}

interface NewsletterMla {
  nameEn: string;
  nameMr: string;
  designationEn: string;
  designationMr: string;
  visionEn: string | null;
  visionMr: string | null;
  photoUrl: string;
}

interface NewsletterIssueData {
  titleEn: string;
  titleMr: string;
  issueLabelEn: string;
  issueLabelMr: string;
  summaryEn: string;
  summaryMr: string;
  coverImage: string;
}

interface NewsletterClientProps {
  places: NewsletterPlace[];
  works: NewsletterWork[];
  notices: NewsletterNotice[];
  mla: NewsletterMla | null;
  latestIssue?: NewsletterIssueData | null;
}

const COVER_IMAGE =
  "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=80";

function PageHeader({
  pageNum,
  title,
  issue
}: {
  pageNum: string;
  title: string;
  issue: string;
}) {
  return (
    <div className="flex items-center justify-between bg-[#4a5d23] px-6 py-3 text-white">
      <div className="flex items-center gap-3 text-sm sm:text-base font-bold">
        <span className="text-amber-200">{pageNum}</span>
        <span>{title}</span>
      </div>
      <span className="text-xs sm:text-sm font-semibold text-amber-100">
        {issue}
      </span>
    </div>
  );
}

export default function NewsletterClient({
  places,
  works,
  notices,
  mla,
  latestIssue
}: NewsletterClientProps) {
  const { lang, pick } = useLanguage();
  const isMr = lang === "mr";

  const magTitle = latestIssue
    ? pick(latestIssue.titleMr, latestIssue.titleEn)
    : isMr
      ? "अकोले: एक अनोखं जग"
      : "Akole: A Unique World";
  const issueLabel = latestIssue
    ? pick(latestIssue.issueLabelMr, latestIssue.issueLabelEn)
    : isMr
      ? "डिसेंबर २०२६ / अंक १"
      : "December 2026 / Issue 1";
  const coverImg = latestIssue?.coverImage || COVER_IMAGE;
  const coverSummary = latestIssue
    ? pick(latestIssue.summaryMr, latestIssue.summaryEn)
    : isMr
      ? "अकोले तालुक्यातील सह्याद्रीच्या पर्वतरांगा, कळसूबाई शिखर, भंडारदरा धरण, प्राचीन हेमाडपंती मंदिरे आणि लोककल्याणकारी विकासकामांचा मासिक आढावा. पर्यावरणपूरक पर्यटन, स्थानिक संस्कृती संवर्धन आणि पारदर्शक प्रशासन यांचा संगम या अंकात मांडण्यात आला आहे."
      : "A monthly digest of Akole Taluka's Sahyadri peaks, Bhandardara Dam, ancient Hemadpanti temples, and civic development works—bringing together sustainable eco-tourism, cultural heritage, and transparent governance.";
  const coverPlaces = places.slice(0, 3);
  const featurePlaces = places.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-200/80 py-6 print:bg-white print:py-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          {isMr ? "मुख्यपृष्ठावर जा" : "Back to Home"}
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-emerald-800 transition"
          >
            <Printer className="h-4 w-4 text-amber-300" />
            {isMr ? "PDF डाउनलोड / प्रिंट करा" : "Download PDF / Print"}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-8 px-4 print:max-w-none print:space-y-0 print:px-0">
        {/* PAGE 1: COVER */}
        <article className="relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl print:rounded-none print:shadow-none print:break-after-page">
          <img
            src={coverImg}
            alt="Akole Sahyadri Waterfall"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/35 to-slate-950/90" />

          <div className="relative z-10 flex min-h-[920px] flex-col justify-between p-8 sm:p-12">
            {/* Top Emblem & Title */}
            <div className="text-center space-y-3 pt-2">
              <div className="mx-auto inline-flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D97706] text-white shadow-lg">
                  <Mountain className="h-8 w-8" />
                </div>
                <span className="mt-2 text-xs font-extrabold uppercase tracking-widest text-[#9a3412]">
                  {isMr ? "आपलं अकोले ई-मासिक" : "AAPLA AKOLE E-MAGAZINE"}
                </span>
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                {isMr ? "अकोले तालुका:" : "Akole Taluka:"}
              </h2>
              <h1 className="text-4xl font-black tracking-tight text-[#3d521b] drop-shadow-sm sm:text-6xl">
                {isMr ? "एक अनोखं जग" : "A Unique World"}
              </h1>

              <div className="mx-auto max-w-xl rounded-full bg-[#4a5d23]/95 px-6 py-2 text-xs font-bold text-white shadow-md sm:text-sm">
                {isMr
                  ? "तालुका प्रशासन, सह्याद्री पर्यटन व विकास बुलेटिन — आपलं अकोले"
                  : "Taluka Governance, Sahyadri Tourism & Development Bulletin"}
              </div>
              <p className="text-xs font-bold text-slate-800">{issueLabel}</p>
            </div>

            {/* Bottom 3-Card Photo Strip + Intro */}
            <div className="space-y-6 pt-32">
              <div className="rounded-2xl bg-slate-950/75 p-4 backdrop-blur-sm border border-white/15">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {coverPlaces.map((p) => (
                    <div key={p.id} className="space-y-2 text-center">
                      <div className="aspect-[4/3] overflow-hidden rounded-lg border-2 border-amber-400/70">
                        <img
                          src={p.imageUrl}
                          alt={pick(p.nameMr, p.nameEn)}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-bold text-amber-200">
                        {pick(p.nameMr, p.nameEn)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-center text-xs leading-relaxed text-slate-100 sm:text-sm">
                {coverSummary}
              </p>
            </div>
          </div>
        </article>

        {/* PAGE 2: DEVELOPMENT WORKS & IMPORTANT NEWS */}
        <article className="overflow-hidden rounded-2xl bg-white shadow-xl print:rounded-none print:shadow-none print:break-after-page">
          <PageHeader
            pageNum={isMr ? "०२" : "02"}
            title={magTitle}
            issue={issueLabel}
          />

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-lg font-extrabold text-[#4a5d23]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
              <h2>
                {isMr
                  ? "महत्त्वाच्या बातम्या व विकासकामे"
                  : "Key News & Development Works"}
              </h2>
            </div>

            <div className="space-y-6">
              {works.map((w) => (
                <div key={w.id} className="space-y-3">
                  <div className="rounded-md bg-[#7c7a38] px-4 py-2 text-white shadow-sm">
                    <h3 className="text-sm font-bold sm:text-base">
                      {pick(w.titleMr, w.titleEn)}
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-12 items-start">
                    <div className="sm:col-span-4 rounded-xl border-2 border-[#D97706] bg-amber-50/50 p-4 space-y-2 text-xs">
                      <p className="font-bold text-[#14532D]">
                        {isMr ? "गाव / मंडळ:" : "Village / Circle:"}{" "}
                        <span className="text-slate-800">
                          {pick(w.villageMr, w.villageEn)} ({w.circleName})
                        </span>
                      </p>
                      <p className="font-bold text-[#14532D]">
                        {isMr ? "निधी:" : "Budget:"}{" "}
                        <span className="text-[#D97706]">
                          {pick(w.budgetMr, w.budgetEn)}
                        </span>
                      </p>
                      <p className="font-bold text-[#14532D]">
                        {isMr ? "स्थिती:" : "Status:"}{" "}
                        <span className="inline-block rounded bg-[#14532D] px-2 py-0.5 text-[10px] text-white">
                          {w.status}
                        </span>
                      </p>
                      <p className="text-slate-600">
                        {isMr ? "वर्ष:" : "Year:"} {w.sanctionedYear}
                      </p>
                    </div>

                    <p className="sm:col-span-8 text-sm leading-relaxed text-slate-700">
                      {pick(w.descriptionMr, w.descriptionEn)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t-2 border-[#7c7a38]/50 pt-3 text-right text-[11px] font-semibold text-slate-500">
              {magTitle} • {issueLabel}
            </div>
          </div>
        </article>

        {/* PAGE 3: FEATURED TOURISM DESTINATIONS */}
        <article className="overflow-hidden rounded-2xl bg-white shadow-xl print:rounded-none print:shadow-none print:break-after-page">
          <PageHeader
            pageNum={isMr ? "०३" : "03"}
            title={magTitle}
            issue={issueLabel}
          />

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2 text-lg font-extrabold text-[#4a5d23]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
              <h2>
                {isMr
                  ? "अकोल्यातील प्रसिद्ध पर्यटन स्थळे"
                  : "Featured Destinations in Akole"}
              </h2>
            </div>

            <div className="space-y-6">
              {featurePlaces.map((p, idx) => (
                <div key={p.id} className="space-y-3">
                  <div className="rounded-md bg-[#7c7a38] px-4 py-1.5 text-white">
                    <h3 className="text-sm font-bold sm:text-base">
                      {pick(p.nameMr, p.nameEn)}
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-12 items-center">
                    <div
                      className={`sm:col-span-5 ${
                        idx % 2 === 1 ? "sm:order-2" : ""
                      }`}
                    >
                      <div className="aspect-[16/10] overflow-hidden rounded-lg border-2 border-[#D97706] shadow-sm">
                        <img
                          src={p.imageUrl}
                          alt={pick(p.nameMr, p.nameEn)}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <div
                      className={`sm:col-span-7 space-y-2 ${
                        idx % 2 === 1 ? "sm:order-1" : ""
                      }`}
                    >
                      <p className="text-xs font-bold text-[#D97706]">
                        {isMr ? "अकोल्यापासून अंतर:" : "From Akole:"}{" "}
                        {p.distanceAkole} •{" "}
                        {pick(p.bestSeasonMr, p.bestSeasonEn)}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {pick(p.historyMr, p.historyEn)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t-2 border-[#7c7a38]/50 pt-3 text-right text-[11px] font-semibold text-slate-500">
              {magTitle} • {issueLabel}
            </div>
          </div>
        </article>

        {/* PAGE 4: GOVERNANCE, MLA VISION & NOTICES */}
        <article className="overflow-hidden rounded-2xl bg-white shadow-xl print:rounded-none print:shadow-none print:break-after-page">
          <PageHeader
            pageNum={isMr ? "०४" : "04"}
            title={magTitle}
            issue={issueLabel}
          />

          <div className="p-6 sm:p-10 space-y-7">
            {mla && (
              <div className="space-y-3">
                <div className="rounded-md bg-[#7c7a38] px-4 py-2 text-white">
                  <h3 className="text-sm font-bold sm:text-base">
                    {isMr
                      ? "लोकप्रतिनिधी संदेश — २१६ अकोले विधानसभा"
                      : "Representative Message — 216 Akole Constituency"}
                  </h3>
                </div>
                <div className="grid gap-5 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-4">
                    <div className="aspect-square overflow-hidden rounded-xl border-2 border-[#D97706] shadow-md">
                      <img
                        src={mla.photoUrl}
                        alt={pick(mla.nameMr, mla.nameEn)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-8 space-y-2">
                    <h4 className="text-lg font-extrabold text-[#14532D]">
                      {pick(mla.nameMr, mla.nameEn)}
                    </h4>
                    <p className="text-xs font-bold text-[#D97706]">
                      {pick(mla.designationMr, mla.designationEn)}
                    </p>
                    {mla.visionMr && (
                      <p className="text-sm leading-relaxed text-slate-700">
                        {pick(mla.visionMr, mla.visionEn || mla.visionMr)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div className="rounded-md bg-[#4a5d23] px-4 py-2 text-white">
                <h3 className="text-sm font-bold sm:text-base">
                  {isMr
                    ? "प्रशासकीय सूचना व नागरिक जनजागृती"
                    : "Civic Advisories & Public Notices"}
                </h3>
              </div>

              <div className="grid gap-3">
                {notices.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1"
                  >
                    <h4 className="text-sm font-bold text-[#14532D]">
                      {pick(n.titleMr, n.titleEn)}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {pick(n.contentMr, n.contentEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* PAGE 5: BACK COVER */}
        <article className="relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl print:rounded-none print:shadow-none">
          <img
            src={coverImg}
            alt="Akole Back Cover"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950/95" />

          <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-8 sm:p-12 text-center">
            <div className="mx-auto space-y-2">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D97706] text-white shadow-lg">
                <Mountain className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                आपलं अकोले | Aapla Akole
              </h3>
              <p className="text-xs text-amber-300 font-semibold">
                {isMr
                  ? "अकोले तालुका, जिल्हा अहिल्यानगर — ४२२६०१"
                  : "Akole Taluka, Dist. Ahilyanagar — 422601"}
              </p>
            </div>

            <div className="mx-auto w-full max-w-2xl rounded-2xl bg-[#4a5d23]/95 p-5 space-y-3 border border-white/15">
              <p className="text-sm font-bold text-amber-200">
                {isMr ? "संपर्क व अधिकृत दुवे" : "Contact & Official Links"}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-300" />
                  Tahsil Office, Akole - 422601
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-amber-300" />
                  Control Room: 02424-221222
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-amber-300" />
                  216 Akole (ST) • Maharashtra
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div className="mt-8 print:hidden">
        <NewsletterSubscribeBox lang={lang} />
      </div>
    </div>
  );
}
