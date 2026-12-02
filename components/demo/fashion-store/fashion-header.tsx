"use client";

import React, { useState } from "react";
import { Search, ShoppingBag, X } from "lucide-react";
import {
  CategoryFilter,
  FASHION_CATEGORIES,
  toPersianDigits,
} from "@/lib/fashion-store";

interface FashionHeaderProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function FashionHeader({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
}: FashionHeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#E5E5E5] transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-[#111111] text-[#FAFAFA] text-[12px] font-medium py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>
          ارسال رایگان برای خریدهای بالای ۳.۵ میلیون تومان | تحویل اکسپرس در سراسر کشور
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Right (in RTL): Brand Wordmark */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onSelectCategory("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-right group flex flex-col focus:outline-none"
          >
            <span className="text-xl sm:text-2xl font-black tracking-widest text-[#111111] uppercase font-sans">
              NOIR STUDIO
            </span>
            <span className="text-[11px] font-light text-[#666666] tracking-wider -mt-1 group-hover:text-[#111111] transition-colors">
              نوآر استودیو | آتلیه مد معاصر
            </span>
          </button>
        </div>

        {/* Center: Category Quick Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {FASHION_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  const el = document.getElementById("products-catalog");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className={`relative px-4 py-2 text-sm font-medium transition-all rounded-full ${
                  isActive
                    ? "text-[#111111] bg-[#EEEEEE]"
                    : "text-[#666666] hover:text-[#111111] hover:bg-[#F2F2F2]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </nav>

        {/* Left: Search & Cart Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Search Input */}
          <div className="relative flex items-center">
            {isSearchOpen ? (
              <div className="flex items-center bg-white border border-[#111111] rounded-full px-3 py-1.5 w-48 sm:w-64 transition-all shadow-sm">
                <Search className="w-4 h-4 text-[#888888] ml-2 shrink-0" />
                <input
                  type="text"
                  placeholder="جستجو در محصولات..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent text-xs text-[#111111] focus:outline-none placeholder:text-[#999999]"
                />
                <button
                  onClick={() => {
                    onSearchChange("");
                    setIsSearchOpen(false);
                  }}
                  className="text-[#888888] hover:text-[#111111] p-0.5 rounded-full"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="جستجو"
                className="p-2.5 rounded-full text-[#444444] hover:text-[#111111] hover:bg-[#EFEFEF] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Cart Trigger Badge */}
          <button
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative flex items-center gap-2 bg-[#111111] text-[#FAFAFA] hover:bg-[#252525] px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full transition-all shadow-sm active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-semibold hidden sm:inline">سبد خرید</span>
            <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-bold rounded-full bg-white text-[#111111]">
              {toPersianDigits(cartCount)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
