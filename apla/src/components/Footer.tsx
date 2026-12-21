"use client";

import React from "react";
import Link from "next/link";
import { Mountain, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-300 bg-topo-dark border-t border-emerald-900/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-amber-300">
                <Mountain className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  आपलं अकोले | Aapla Akole
                </h3>
                <p className="text-xs text-emerald-400">{t.talukaTag}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.footer.about}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/places" className="hover:text-white transition">
                  {t.nav.places}
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-white transition">
                  {t.nav.leadership}
                </Link>
              </li>
              <li>
                <Link href="/tahsil" className="hover:text-white transition">
                  {t.nav.tahsil}
                </Link>
              </li>
              <li>
                <Link href="/citizen-desk" className="hover:text-white transition">
                  {t.nav.citizenDesk}
                </Link>
              </li>
              <li>
                <Link href="/hub" className="hover:text-white transition">
                  अकोले सुविधा कक्ष (Bus / APMC / Jobs)
                </Link>
              </li>
              <li>
                <Link href="/newsletter" className="hover:text-white transition">
                  आपलं अकोले ई-मासिक / Newsletter
                </Link>
              </li>
              <li>
                <a
                  href="https://akole-tourism-38n3-fdey8qkn0-sherians.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 transition font-semibold"
                >
                  {t.hero.tourismPortal} ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Emergency / Civic */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              {t.footer.civicLinks}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Tahsil Office, Akole, Dist. Ahilyanagar - 422601</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Control Room: 02424-221222</span>
              </li>
              <li>
                <Link
                  href="/login"
                  className="inline-block rounded-md border border-emerald-700/60 bg-emerald-950/60 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-900"
                >
                  {t.nav.login} / {t.nav.admin}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>{t.footer.rights}</p>
          <p>216 Akole (ST) • Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}
