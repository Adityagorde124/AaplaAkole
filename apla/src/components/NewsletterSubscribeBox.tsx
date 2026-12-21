"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, BookOpen } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export default function NewsletterSubscribeBox({ lang = "mr" }: { lang?: Lang }) {
  const isMr = lang === "mr";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Subscription failed.");
      } else {
        setStatus("success");
        setMessage(
          isMr
            ? "आपलं अकोले ई-मासिक सदस्यता यशस्वीरित्या नोंदवली गेली!"
            : data.message || "Subscribed!"
        );
        setEmail("");
      }
    } catch {
      setStatus("error");
      setMessage(isMr ? "नेटवर्क त्रुटी. कृपया पुन्हा प्रयत्न करा." : "Network error.");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-amber-500/30 bg-white/35 p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5 max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-0.5 text-[11px] font-bold text-amber-900">
            <Mail className="h-3.5 w-3.5 text-[#D97706]" />
            {isMr ? "आपलं अकोले ई-मासिक" : "Aapla Akole E-Magazine"}
          </span>
          <h2 className="text-xl font-extrabold text-[#14532D] sm:text-2xl">
            {isMr
              ? "अकोले: एक अनोखं जग — मासिक बुलेटिन मिळवा"
              : "Subscribe to Akole Monthly Newsletter"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {isMr
              ? "अकोले तालुक्यातील विकासकामे, पर्यटन माहिती व महत्त्वाच्या सूचना थेट ईमेलवर मिळवा."
              : "Get monthly updates on Akole development works, Sahyadri tourism, and civic notices."}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 w-full lg:w-auto lg:min-w-[420px]">
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isMr ? "तुमचा ईमेल पत्ता टाका..." : "Enter your email address..."}
              className="flex-1 rounded-xl border border-emerald-900/20 bg-white/80 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#14532D]"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-xl bg-[#14532D] px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-800 transition disabled:opacity-60"
            >
              {status === "loading"
                ? isMr
                  ? "नोंदणी सुरू..."
                  : "Subscribing..."
                : isMr
                  ? "सदस्य व्हा"
                  : "Subscribe"}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            {status === "success" ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" /> {message}
              </span>
            ) : status === "error" ? (
              <span className="font-bold text-red-600">{message}</span>
            ) : (
              <span className="text-slate-500">
                {isMr ? "मोफत मासिक ई-बुलेटिन" : "Free monthly digital digest"}
              </span>
            )}

            <Link
              href="/newsletter"
              className="inline-flex items-center gap-1 font-bold text-[#D97706] hover:underline"
            >
              <BookOpen className="h-3.5 w-3.5" />
              {isMr ? "नवीन अंक वाचा" : "Read Latest Issue"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
