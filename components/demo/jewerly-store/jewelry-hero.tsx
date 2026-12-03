"use client";

import React from "react";
import { ArrowDownLeft, Eye } from "lucide-react";
import {
  HERO_FEATURED_PIECE,
  JewelryProduct,
  formatToman,
} from "@/lib/jewerly-store";

interface JewelryHeroProps {
  onExploreCollection: () => void;
  onInspectHeroPiece: (piece: JewelryProduct) => void;
}

export function JewelryHero({
  onExploreCollection,
  onInspectHeroPiece,
}: JewelryHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[rgba(212,175,55,0.22)]">
      {/* Subtle Ambient Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_40%,rgba(212,175,55,0.08),transparent_55%),radial-gradient(ellipse_at_80%_75%,rgba(200,205,212,0.05),transparent_50%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Right (in RTL): Editorial Copy & Gold CTA */}
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="flex items-center gap-3 text-xs text-[#D4AF37] tracking-wide">
              <span>آتلیه جواهرسازی زرین‌تاج</span>
              <span aria-hidden="true" className="text-[#5E5A52]">
                /
              </span>
              <span className="text-[#C8CDD4]">تهران، کلکسیون فاخر</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F3EE] leading-[1.3] [text-wrap:balance]">
              درخشش جاودانه طلای ۱۸ عیار و نقره استرلینگ
            </h1>

            <p className="text-sm sm:text-base text-[#B7B3AA] leading-[1.85] max-w-xl">
              هر آفریده در کارگاه زرین‌تاج با دستان استادکاران طلاساز تهران شکل
              می‌گیرد؛ پیوندی دقیق میان عیار اصیل، تراش‌های کلکسیونی نگین و
              طراحی معاصر برای ماندگاری در گذر زمان.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0A0A0C] bg-[#D4AF37] hover:bg-[#E6C767] border border-[#E6C767] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>مشاهده کلکسیون فاخر</span>
                <ArrowDownLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onInspectHeroPiece(HERO_FEATURED_PIECE)}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F5F3EE] bg-transparent hover:bg-[#121216] border border-[rgba(212,175,55,0.4)] hover:border-[#D4AF37] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="w-4 h-4 text-[#D4AF37]" />
                <span>بررسی قطعه منتخب</span>
              </button>
            </div>

            {/* Quiet Unboxed Spec Strip */}
            <div className="pt-6 border-t border-[rgba(212,175,55,0.16)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A6A29A]">
              <span>عیار استاندارد ۷۵۰ و ۹۲۵</span>
              <span aria-hidden="true">·</span>
              <span>فاکتور رسمی اتحادیه طلا و جواهر</span>
              <span aria-hidden="true">·</span>
              <span>ارسال بیمه‌شده سراسری</span>
            </div>
          </div>

          {/* Left (in RTL): Centerpiece Macro Showcase Card */}
          <div className="lg:col-span-6">
            <div
              onClick={() => onInspectHeroPiece(HERO_FEATURED_PIECE)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onInspectHeroPiece(HERO_FEATURED_PIECE);
                }
              }}
              className="group relative bg-[#121216] border border-[rgba(212,175,55,0.28)] hover:border-[#D4AF37] rounded-sm overflow-hidden transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {/* Studio Radial Spotlight Image Frame */}
              <div className="relative aspect-[4/3] w-full bg-[#0A0A0C] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 jewelry-spotlight z-10"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/demo/jewerly-store/hero-ring.webp"
                  alt={HERO_FEATURED_PIECE.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent opacity-80"
                />
              </div>

              {/* Showcase Specification Footer */}
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[rgba(212,175,55,0.18)]">
                <div className="space-y-1 text-right">
                  <div className="flex items-center gap-2 text-xs text-[#E6C767]">
                    <span>{HERO_FEATURED_PIECE.purityLabel}</span>
                    <span aria-hidden="true">|</span>
                    <span className="tabular-nums">
                      {HERO_FEATURED_PIECE.weightGrams}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#F5F3EE]">
                    {HERO_FEATURED_PIECE.name}
                  </h2>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1">
                  <span className="text-base sm:text-lg font-bold text-[#E6C767] tabular-nums">
                    {formatToman(HERO_FEATURED_PIECE.price)}
                  </span>
                  <span className="text-xs text-[#A6A29A] group-hover:text-[#F5F3EE] transition-colors">
                    جزئیات و انتخاب سایز ←
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
