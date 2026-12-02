"use client";

import React from "react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { formatToman, toPersianDigits } from "@/lib/fashion-store";

interface FashionHeroProps {
  onExploreCollection: () => void;
  onSelectHeroProduct: () => void;
}

export function FashionHero({
  onExploreCollection,
  onSelectHeroProduct,
}: FashionHeroProps) {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 border-b border-[#E5E5E5]">
      {/* Subtle architectural background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F0F0F0_1px,transparent_1px),linear-gradient(to_bottom,#F0F0F0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Right Column (in RTL): Editorial Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-right space-y-6">
            {/* Season Badge */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full border border-[#D5D5D5] bg-white text-[#111111] text-[12px] font-medium shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
              <span>کالکشن جدید پاییز و زمستان ۲۰۲۶</span>
              <span className="text-[#888888] font-mono text-[11px]">| NOIR FW26</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#111111] leading-[1.25] tracking-tight">
              مینیمالیسم مدرن،
              <br />
              <span className="text-[#555555] font-normal">خطوط ماندگار،</span>
              <br />
              خلوص در هر کوک.
            </h1>

            {/* Concise Value Proposition */}
            <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl font-normal">
              نوآر استودیو بازتعریف پوشاک مینیمال برای زندگی معاصر است؛ ترکیب پارچه‌های طبیعی ایتالیایی، الگوهای هندسی جسورانه و راحتی تمام‌عیار برای کسانی که زیبایی را در سادگی مطلق می‌بینند.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreCollection}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] text-white hover:bg-[#2A2A2A] text-sm font-semibold transition-all shadow-md active:scale-95 group"
              >
                <span>مشاهده کالکشن جدید</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onSelectHeroProduct}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#D0D0D0] text-[#111111] hover:bg-[#F5F5F5] text-sm font-medium transition-all shadow-xs active:scale-95 group"
              >
                <span>محصول برگزیده هفته</span>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#111111] group-hover:translate-x-[-2px] transition-transform" />
              </button>
            </div>

            {/* Key Quality Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E5E5E5] text-right">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#111111]">
                  {toPersianDigits("100")}%
                </p>
                <p className="text-xs text-[#666666] mt-0.5">الیاف طبیعی و خالص</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#111111]">
                  {toPersianDigits("48")}h
                </p>
                <p className="text-xs text-[#666666] mt-0.5">ارسال تضمینی سراسری</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#111111]">
                  {toPersianDigits("7")} روز
                </p>
                <p className="text-xs text-[#666666] mt-0.5">ضمانت تعویض سایز</p>
              </div>
            </div>
          </div>

          {/* Left Column (in RTL): Architectural Product Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none bg-white border border-[#E0E0E0] rounded-2xl p-4 shadow-lg group hover:shadow-xl transition-shadow">
              {/* Product Badge */}
              <div className="absolute top-7 right-7 z-20">
                <span className="bg-[#111111] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                  شاهکار کالکشن
                </span>
              </div>

              {/* High-res Hero Image (Standard <img> tag for Vercel build safety) */}
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#F0F0F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=80"
                  alt="کت تک پشمی اورسایز نوآر استودیو"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                {/* Bottom Overlay Info on Card */}
                <div className="absolute bottom-4 inset-x-4 text-white text-right space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-neutral-300 font-mono">
                    LIMITED EDITION
                  </span>
                  <h3 className="text-lg font-bold">کت تک پشمی اورسایز ویرجین</h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm font-semibold text-white">
                      {formatToman(4850000)}
                    </span>
                    <button
                      onClick={onSelectHeroProduct}
                      className="text-xs bg-white text-[#111111] px-3.5 py-1.5 rounded-full font-medium hover:bg-neutral-100 transition-colors shadow-sm"
                    >
                      بررسی سریع
                    </button>
                  </div>
                </div>
              </div>

              {/* Sub-card details */}
              <div className="mt-4 pt-3 border-t border-[#F0F0F0] flex items-center justify-between text-xs text-[#666666]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>موجودی سایزهای S تا XL</span>
                </div>
                <span className="font-mono text-[#888888]">SKU: NS-01-VIRGIN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
