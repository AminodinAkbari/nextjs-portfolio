"use client";

import { usePathname } from "next/navigation";
import * as React from "react";

import { experiences } from "@/config/experience";
import { Projects } from "@/config/projects";
import { Dictionary, getDictionary } from "@/lib/i18n/translations";
import {
  Direction,
  getDirection,
  isLanguage,
  LANGUAGE_COOKIE,
  LANGUAGE_STORAGE_KEY,
  Language,
} from "@/lib/i18n/types";

interface LanguageContextValue {
  language: Language;
  dir: Direction;
  isRtl: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Dictionary;
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(
  undefined
);

function persistLanguage(lang: Language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  try {
    const isHttps =
      typeof window !== "undefined" && window.location.protocol === "https:";
    const sameSite = isHttps ? "SameSite=None; Secure" : "SameSite=Lax";
    document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; ${sameSite}`;
  } catch {
    // Ignore cookie write errors
  }
}

function getDocumentTitle(pathname: string | null, t: Dictionary): string | null {
  if (!pathname || pathname.startsWith("/demo")) return null;

  const siteName = t.site.name;
  if (pathname === "/") {
    return `${t.pages.home.metadata.title} | ${siteName}`;
  }
  if (pathname === "/projects") {
    return `${t.pages.projects.metadata.title} | ${siteName}`;
  }
  if (pathname.startsWith("/projects/")) {
    const projectId = pathname.slice("/projects/".length).split("/")[0];
    const localized = t.projects.items[projectId];
    const fallback = Projects.find((p) => p.id === projectId)?.companyName;
    const title = localized?.title || fallback || t.pages.projects.metadata.title;
    return `${title} | ${siteName}`;
  }
  if (pathname === "/experience") {
    return `${t.pages.experience.metadata.title} | ${siteName}`;
  }
  if (pathname.startsWith("/experience/")) {
    const expId = pathname.slice("/experience/".length).split("/")[0];
    const exp = experiences.find((e) => e.id === expId);
    if (exp) {
      const localized = t.experience.items[expId];
      const position = localized?.position || exp.position;
      return `${t.experience.metaTitle(position, exp.company)} | ${siteName}`;
    }
    return `${t.pages.experience.metadata.title} | ${siteName}`;
  }
  if (pathname === "/contributions") {
    return `${t.pages.contributions.metadata.title} | ${siteName}`;
  }
  if (pathname === "/skills") {
    return `${t.pages.skills.metadata.title} | ${siteName}`;
  }
  if (pathname === "/contact") {
    return `${t.pages.contact.metadata.title} | ${siteName}`;
  }
  return null;
}

interface LanguageProviderProps {
  initialLanguage: Language;
  children: React.ReactNode;
}

export function LanguageProvider({
  initialLanguage,
  children,
}: LanguageProviderProps) {
  const pathname = usePathname();
  const [language, setLanguageState] = React.useState<Language>(initialLanguage);

  // Sync fallback from localStorage if third-party cookies were blocked
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isLanguage(stored) && stored !== initialLanguage) {
        setLanguageState(stored);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [initialLanguage]);

  const dir = getDirection(language);
  const t = React.useMemo(() => getDictionary(language), [language]);

  // Keep <html> lang, dir, and document.title in sync outside /demo
  React.useEffect(() => {
    if (pathname?.startsWith("/demo")) return;

    const root = document.documentElement;
    if (root.lang !== language) {
      root.lang = language;
    }
    if (root.dir !== dir) {
      root.dir = dir;
    }

    const nextTitle = getDocumentTitle(pathname, t);
    if (nextTitle) {
      document.title = nextTitle;
    }
  }, [language, dir, pathname, t]);

  const setLanguage = React.useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    persistLanguage(nextLang);
  }, []);

  const toggleLanguage = React.useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === "en" ? "fa" : "en";
      persistLanguage(next);
      return next;
    });
  }, []);

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRtl: language === "fa",
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, dir, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
