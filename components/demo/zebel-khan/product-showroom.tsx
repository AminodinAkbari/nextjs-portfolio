"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { MessageCircle, Sparkles } from "lucide-react";

import { ZEBEL_CATEGORY_SELECT_EVENT } from "@/components/demo/zebel-khan/product-spotlights";

import {
  buildProductWhatsAppUrl,
  formatProductPrice,
  toPersianDigits,
  ZEBEL_CATEGORIES,
  ZEBEL_PRODUCTS,
  type ZebelBadgeType,
  type ZebelCategoryId,
} from "@/lib/zebel-khan";

const BADGE_STYLES: Record<
  ZebelBadgeType,
  { bg: string; text: string; border: string }
> = {
  جدید: {
    bg: "bg-[#88D4C6]",
    text: "text-[#194740]",
    border: "border-white",
  },
  پرطرفدار: {
    bg: "bg-[#F382B2]",
    text: "text-white",
    border: "border-white",
  },
  پینترستی: {
    bg: "bg-[#878DDD]",
    text: "text-white",
    border: "border-white",
  },
  "مناسب هدیه": {
    bg: "bg-[#B7E15E]",
    text: "text-[#2B430C]",
    border: "border-white",
  },
};

export function ProductShowroom() {
  const [activeCategory, setActiveCategory] = useState<ZebelCategoryId>("all");

  useEffect(() => {
    const onSelectCategory = (event: Event) => {
      const customEvent = event as CustomEvent<ZebelCategoryId>;
      if (customEvent.detail) {
        setActiveCategory(customEvent.detail);
      }
    };
    window.addEventListener(ZEBEL_CATEGORY_SELECT_EVENT, onSelectCategory);
    return () => {
      window.removeEventListener(ZEBEL_CATEGORY_SELECT_EVENT, onSelectCategory);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") {
      return ZEBEL_PRODUCTS;
    }
    return ZEBEL_PRODUCTS.filter(
      (product) => product.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section
      id="catalog"
      className="scroll-mt-16 bg-[#FFFDFB] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FD] px-3 py-1 text-[11px] font-extrabold text-[#6870C6]">
              <Sparkles className="h-3.5 w-3.5 text-[#E85E98]" />
              <span>ویترین محصولات زبل خان</span>
            </div>
            <h2 className="mt-2 text-xl font-black text-[#2B2752] sm:text-2xl">
              محبوب‌ترین‌های فانتزی و پینترستی
            </h2>
          </div>
          <p className="text-xs font-semibold text-[#726D93]">
            نمایش {toPersianDigits(filteredProducts.length)} محصول دست‌چین‌شده
          </p>
        </div>

        {/* Thumb-Friendly Horizontally Scrollable Filter Pills */}
        <div
          role="tablist"
          aria-label="دسته‌بندی محصولات زبل خان"
          className="zebel-no-scrollbar -mx-3.5 mt-4 flex items-center gap-2 overflow-x-auto px-3.5 pb-2 pt-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {ZEBEL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all active:scale-95 sm:text-[13px] ${
                  isActive
                    ? "border-[#6F75C8] bg-[#7E84D6] text-white shadow-[0_5px_14px_-4px_rgba(126,132,214,0.65)]"
                    : "border-[#EAE7F6] bg-white text-[#4E4A74] hover:border-[#F5B2CF] hover:bg-[#FFF5FA]"
                }`}
              >
                {cat.pillLabel}
              </button>
            );
          })}
        </div>

        {/* 2-Column Mobile Product Grid -> 3 Col Tablet -> 4 Col Desktop */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const badgeStyle = product.badge
              ? BADGE_STYLES[product.badge]
              : null;
            const whatsappHref = buildProductWhatsAppUrl(product.title);
            const isInquiryPrice = product.price === null;

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[22px] border-2 border-[#EFEAF8] bg-white p-2.5 shadow-[0_8px_22px_-12px_rgba(110,104,168,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F5B8D2] hover:shadow-[0_14px_28px_-12px_rgba(231,97,154,0.26)] sm:rounded-[26px] sm:p-3"
              >
                {/* Pastel Framed Square Product Photo */}
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-[16px] sm:rounded-[18px]"
                  style={{ backgroundColor: product.frameTint }}
                >
                  <Image
                    src={product.imageSrc}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 23vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Studio Madrid-style Corner Pill Badge */}
                  {product.badge && badgeStyle && (
                    <span
                      className={`absolute right-2 top-2 z-10 rounded-full border ${badgeStyle.border} ${badgeStyle.bg} ${badgeStyle.text} px-2.5 py-0.5 text-[10px] font-black shadow-sm sm:text-[11px]`}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col pt-2.5 sm:pt-3">
                  <span className="truncate text-[10px] font-bold text-[#857FA8] sm:text-[11px]">
                    {product.categoryLabel}
                  </span>

                  <h3 className="mt-1 line-clamp-2 min-h-[2.6rem] text-xs font-extrabold leading-relaxed text-[#2B2752] sm:min-h-[2.85rem] sm:text-sm">
                    {product.title}
                  </h3>

                  <p className="mt-1 hidden line-clamp-2 text-[11px] leading-5 text-[#6D688E] sm:block">
                    {product.subtitle}
                  </p>

                  {/* Price + One-Tap WhatsApp Order/Inquiry CTA */}
                  <div className="mt-auto pt-2.5 sm:pt-3">
                    <div className="mb-2 flex items-center justify-between rounded-xl bg-[#FAF8FF] px-2.5 py-1.5">
                      <span className="text-[10px] font-semibold text-[#7A759D]">
                        قیمت:
                      </span>
                      <span
                        className={`text-xs font-black sm:text-[13px] ${
                          isInquiryPrice ? "text-[#6870C6]" : "text-[#D94C87]"
                        }`}
                      >
                        {formatProductPrice(product.price)}
                      </span>
                    </div>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#FFF0F6] px-2.5 py-2 text-center text-[11px] font-extrabold text-[#D64783] ring-1 ring-[#F9C6DC] transition-all hover:bg-[#F177AC] hover:text-white hover:ring-[#F177AC] active:scale-[0.98] sm:min-h-[40px] sm:rounded-2xl sm:text-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                      <span className=" leading-tight">
                        سفارش / استعلام در واتساپ
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
