"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageToggle.groupAria}
      dir="ltr"
      className={cn(
        "inline-flex h-8 items-center rounded-md border border-border bg-background/80 p-0.5 text-xs font-medium shadow-sm transition-colors",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        aria-label={t.languageToggle.switchToEnAria}
        className={cn(
          "inline-flex h-full items-center justify-center rounded-[calc(var(--radius)-4px)] px-2 font-sans text-[11px] font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          language === "en"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("fa")}
        aria-pressed={language === "fa"}
        aria-label={t.languageToggle.switchToFaAria}
        className={cn(
          "inline-flex h-full items-center justify-center rounded-[calc(var(--radius)-4px)] px-2 font-persian text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          language === "fa"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        فارسی
      </button>
    </div>
  );
}
