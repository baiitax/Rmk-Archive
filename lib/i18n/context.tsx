"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { ArchiveLocale } from "@/types/archive";
import { TRANSLATIONS, type TranslationDictionary } from "./translations";

interface LanguageContextValue {
  locale: ArchiveLocale;
  setLocale: (locale: ArchiveLocale) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => undefined,
  t: TRANSLATIONS.en,
});

const STORAGE_KEY = "rmk_archive_locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<ArchiveLocale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ha" || saved === "en") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const setLocale = (next: ArchiveLocale) => {
    setLocaleState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
      // Hausa uses Latin (Boko) script and is strictly Left-to-Right (Section 11)
      document.documentElement.dir = "ltr";
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
