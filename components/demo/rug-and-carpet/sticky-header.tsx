"use client";

import React from "react";
import { Moon, Phone, Sun } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import { ToranjMedallion } from "@/components/demo/rug-and-carpet/persian-ornament";
import { useRugTheme } from "@/components/demo/rug-and-carpet/theme-shell";
import {
  buildRugWhatsAppUrl,
  RUG_GENERAL_WHATSAPP_MESSAGE,
  RUG_STORE_INFO,
} from "@/lib/rug-and-carpet";

const iconBtn =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--tk-border)] bg-[var(--tk-surface)] text-[var(--tk-text)] transition-all hover:border-[var(--tk-gold)] hover:text-[var(--tk-gold)] active:scale-95";

export function StickyHeader() {
  const { mode, toggle } = useRugTheme();
  const isDark = mode === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--tk-border)] bg-[var(--tk-header-bg)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--tk-primary)] text-[var(--tk-gold)] shadow-[0_6px_16px_-6px_var(--tk-shadow)]">
            <ToranjMedallion className="h-6 w-6" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[15px] font-black text-[var(--tk-text)] sm:text-base">
              {RUG_STORE_INFO.name}
            </span>
            <span className="hidden truncate text-[11px] font-medium text-[var(--tk-text-muted)] min-[390px]:block">
              {RUG_STORE_INFO.slogan}
            </span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? "فعال‌سازی حالت روشن" : "فعال‌سازی حالت تیره"}
            aria-pressed={isDark}
            className={iconBtn}
          >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <a
            href={RUG_STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="اینستاگرام شهر فرش ترکاشوند"
            className={`${iconBtn} hidden sm:inline-flex`}
          >
            <FaInstagram className="h-[18px] w-[18px]" />
          </a>

          <a href={`tel:${RUG_STORE_INFO.phoneTel}`} aria-label="تماس با فروشگاه" className={iconBtn}>
            <Phone className="h-[18px] w-[18px]" />
          </a>

          <a
            href={buildRugWhatsAppUrl(RUG_GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="گفتگو در واتساپ"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--tk-primary)] px-3.5 text-xs font-extrabold text-[var(--tk-on-primary)] shadow-[0_6px_16px_-6px_var(--tk-shadow)] transition-all hover:brightness-110 active:scale-95"
          >
            <FaWhatsapp className="h-4 w-4 shrink-0" />
            <span className="hidden min-[400px]:inline">واتساپ</span>
          </a>
        </div>
      </div>
    </header>
  );
}
