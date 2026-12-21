"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionary, Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (typeof dictionary)["mr"] | (typeof dictionary)["en"];
  pick: (mr: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("mr");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("aapla_akole_lang");
      if (saved === "en" || saved === "mr") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("aapla_akole_lang", next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "mr" ? "en" : "mr");
  };

  const pick = (mr: string, en: string) => (lang === "mr" ? mr : en);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: dictionary[lang],
        pick
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
