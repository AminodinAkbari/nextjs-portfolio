"use client";

import React, { useState } from "react";
import { Search, ShoppingBag, X } from "lucide-react";
import {
  HEADER_CATEGORIES,
  JewelryCategoryFilter,
  toPersianDigits,
} from "@/lib/jewerly-store";

interface JewelryHeaderProps {
  activeCategory: JewelryCategoryFilter;
  onSelectCategory: (cat: JewelryCategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

function ZarrintajCrest() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <polygon
        points="18,2 32,14 18,34 4,14"
        stroke="#D4AF37"
        strokeWidth="1.25"
        fill="rgba(212, 175, 55, 0.08)"
      />
      <polygon
        points="18,7 26,14 18,27 10,14"
        stroke="#E6C767"
        strokeWidth="0.9"
        fill="none"
      />
      <line x1="4" y1="14" x2="32" y2="14" stroke="#D4AF37" strokeWidth="0.8" />
    </svg>
  );
}

export function JewelryHeader({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
}: JewelryHeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleCategoryClick = (cat: JewelryCategoryFilter) => {
    onSelectCategory(cat);
    const el = document.getElementById("zarrintaj-collection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0C]/92 backdrop-blur-md border-b border-[rgba(212,175,55,0.22)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark & Gold Monogram Crest */}
        <button
          type="button"
          onClick={() => {
            onSelectCategory("all");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 text-right whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded-sm py-1"
        >
          <ZarrintajCrest />
          <span className="flex flex-col leading-tight">
            <span className="text-base sm:text-lg font-bold tracking-wide text-[#F5F3EE]">
              گالری زرین‌تاج
            </span>
            <span className="text-[10px] tracking-[0.22em] text-[#D4AF37] uppercase">
              ZARRINTAJ FINE JEWELRY
            </span>
          </span>
        </button>

        {/* Zone 2: Minimal Single-Line Category Links */}
        <nav
          aria-label="دسته‌بندی جواهرات"
          className="hidden lg:flex items-center gap-6"
        >
          {HEADER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? "text-[#E6C767] font-semibold"
                    : "text-[#C8CDD4] hover:text-[#F5F3EE] font-normal"
                }`}
              >
                {cat.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Live Search Toggle & Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {isSearchOpen ? (
            <div className="flex items-center bg-[#121216] border border-[rgba(212,175,55,0.45)] rounded-sm px-3 py-1.5 w-44 sm:w-60 transition-all">
              <Search className="w-4 h-4 text-[#D4AF37] ml-2 shrink-0" />
              <label htmlFor="jewelry-search-input" className="sr-only">
                جستجو در جواهرات
              </label>
              <input
                id="jewelry-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجو بر اساس نام یا عیار..."
                autoFocus
                className="w-full bg-transparent text-xs text-[#F5F3EE] placeholder:text-[#8E8B82] focus:outline-none"
              />
              <button
                type="button"
                aria-label="بستن جستجو"
                onClick={() => {
                  onSearchChange("");
                  setIsSearchOpen(false);
                }}
                className="text-[#8E8B82] hover:text-[#F5F3EE] p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="جستجو در کلکسیون"
              className="h-10 w-10 flex items-center justify-center rounded-sm border border-[#1A1A20] bg-[#121216] text-[#C8CDD4] hover:text-[#E6C767] hover:border-[rgba(212,175,55,0.4)] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="مشاهده سبد خرید"
            className="h-10 px-3.5 sm:px-4 flex items-center gap-2 rounded-sm border border-[rgba(212,175,55,0.45)] bg-[#121216] text-[#F5F3EE] hover:bg-[#D4AF37] hover:text-[#0A0A0C] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="text-xs font-semibold hidden sm:inline">
              سبد خرید
            </span>
            <span className="text-xs font-bold tabular-nums px-1.5 py-0.5 rounded-sm bg-[rgba(212,175,55,0.18)] text-[#E6C767] group-hover:text-[#0A0A0C]">
              {toPersianDigits(cartCount)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
