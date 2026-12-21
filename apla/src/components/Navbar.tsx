"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Mountain,
  Menu,
  X,
  Languages,
  ShieldCheck,
  LogIn,
  LogOut
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "EDITOR" | "CITIZEN";
}

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data?.user) setUser(data.user);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  };

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/places", label: t.nav.places },
    { href: "/directory", label: t.nav.directory },
    { href: "/leadership", label: t.nav.leadership },
    { href: "/tahsil", label: t.nav.tahsil },
    { href: "/citizen-desk", label: t.nav.citizenDesk },
    { href: "/hub", label: lang === "mr" ? "सुविधा कक्ष" : "Utility Hub" },
    { href: "/newsletter", label: lang === "mr" ? "ई-मासिक" : "Newsletter" }
  ];

  const isStaff = user?.role === "ADMIN" || user?.role === "EDITOR";

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/85 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#14532D] to-emerald-700 text-white shadow-md transition-transform group-hover:scale-105">
            <Mountain className="h-5 w-5 text-amber-300" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight text-[#14532D] sm:text-lg">
                आपलं अकोले
              </span>
              <span className="hidden text-xs font-semibold text-slate-400 sm:inline">
                | Aapla Akole
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500">
              {t.talukaTag}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#14532D] text-white shadow-sm"
                    : "text-slate-700 hover:bg-emerald-50 hover:text-[#14532D]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Language Toggle + Login/Admin */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Toggle Language"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-800 transition hover:bg-amber-100 sm:px-3"
          >
            <Languages className="h-3.5 w-3.5 text-[#D97706]" />
            <span className={lang === "mr" ? "underline decoration-2" : "opacity-65"}>
              मराठी
            </span>
            <span className="text-amber-400">/</span>
            <span className={lang === "en" ? "underline decoration-2" : "opacity-65"}>
              EN
            </span>
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              {isStaff && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D97706] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-amber-700"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t.nav.admin}
                </Link>
              )}
              <button
                onClick={handleLogout}
                title={t.auth.logout}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{t.auth.logout}</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden items-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 sm:inline-flex"
            >
              <LogIn className="h-3.5 w-3.5" />
              {t.nav.login} / {t.nav.admin}
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[#14532D] text-white"
                      : "text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 border-t border-slate-100 pt-2">
              {user ? (
                <div className="flex items-center justify-between gap-2">
                  {isStaff && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-lg bg-[#D97706] px-3 py-2 text-center text-xs font-bold text-white"
                    >
                      {t.nav.admin}
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-center text-xs font-semibold text-slate-700"
                  >
                    {t.auth.logout}
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded-lg bg-[#14532D] px-3 py-2 text-center text-xs font-bold text-white"
                >
                  {t.nav.login} / {t.nav.admin}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
