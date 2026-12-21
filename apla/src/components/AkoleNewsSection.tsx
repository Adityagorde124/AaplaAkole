"use client";

import React, { useEffect, useState } from "react";
import { Newspaper, ExternalLink } from "lucide-react";
import type { Lang } from "@/lib/i18n";

interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
}

interface AkoleNewsResponse {
  items: NewsItem[];
  sourceUrl: string;
  fallback: boolean;
}

const ESAKAL_TOPIC_URL = "https://www.esakal.com/topic/akole";

export default function AkoleNewsSection({ lang = "mr" }: { lang?: Lang }) {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [sourceUrl, setSourceUrl] = useState<string>(ESAKAL_TOPIC_URL);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    fetch("/api/akole-news")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AkoleNewsResponse | null) => {
        if (!mounted || !data) return;
        if (Array.isArray(data.items)) {
          setItems(data.items);
        }
        if (data.sourceUrl) {
          setSourceUrl(data.sourceUrl);
        }
      })
      .catch(() => { })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const isMr = lang === "mr";

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-emerald-900/15 bg-transparent p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#14532D] border border-emerald-200">
              <Newspaper className="h-3.5 w-3.5 text-[#D97706]" />
              {isMr ? "ताज्या स्थानिक घडामोडी" : "Live Regional Updates"}
            </span>
            <h2 className="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
              {isMr ? "अकोले ताज्या बातम्या" : "Akole Taluka News"}
            </h2>
            <p className="text-sm text-slate-600">
              {isMr
                ? "अकोले, भंडारदरा, कळसूबाई, राजूर, कोतूळ, निळवंडे आणि हरिश्चंद्रगड परिसरातील ताज्या बातम्या"
                : "Latest headlines from Akole, Bhandardara, Kalsubai, Rajur, Kotul, Nilwande, and Harishchandragad"}
            </p>
          </div>

          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#14532D] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800"
          >
            {isMr ? "सकाळवर सर्व बातम्या पहा" : "View All on eSakal"}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-slate-100 p-5"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-emerald-900/15 bg-white/30 p-5 transition hover:border-emerald-700/30 hover:bg-white/60 hover:shadow-md"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center rounded-md bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    {item.source || "सकाळ (eSakal)"}
                  </span>
                  <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14532D] hover:text-[#D97706] transition"
                  >
                    {isMr ? "सविस्तर बातमी वाचा" : "Read Full Story"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
