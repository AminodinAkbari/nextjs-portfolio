"use client";

import React, { useMemo, useState } from "react";
import { Layers, Palette, Phone, Ruler, SearchX, Sparkles } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import { CarpetImagePlaceholder } from "@/components/demo/rug-and-carpet/carpet-image-placeholder";
import {
  buildRugProductWhatsAppUrl,
  getRugCategoryLabel,
  RUG_CATEGORIES,
  RUG_PRODUCTS,
  RUG_SHAANEH_FILTERS,
  RUG_STORE_INFO,
  toPersianDigits,
  type RugBadge,
  type RugCategoryFilter,
  type RugProduct,
  type RugShaanehFilter,
} from "@/lib/rug-and-carpet";

const BADGE_STYLES: Record<RugBadge, string> = {
  پرفروش: "bg-[#5A1424] text-[#FAF7F2] border-[#C99A4B]/50",
  جدید: "bg-[#0F3D33] text-[#F3E6CC] border-[#D9B061]/40",
  "تضمین قیمت": "bg-[#D9B061] text-[#2A0E15] border-white/60",
};

const pillBase =
  "shrink-0 rounded-full border px-4 py-2 text-xs font-extrabold transition-all active:scale-95 sm:text-[13px]";

export function ProductShowroom() {
  const [category, setCategory] = useState<RugCategoryFilter>("all");
  const [shaaneh, setShaaneh] = useState<RugShaanehFilter>("all");

  const filtered = useMemo(
    () =>
      RUG_PRODUCTS.filter(
        (p) => (category === "all" || p.category === category) && (shaaneh === "all" || p.shaanehValue === shaaneh)
      ),
    [category, shaaneh]
  );

  const categoryTabs: { id: RugCategoryFilter; label: string }[] = [
    { id: "all", label: "همه" },
    ...RUG_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <section id="catalog" aria-labelledby="tk-catalog-title" className="scroll-mt-20 px-3 pt-14 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="flex flex-col gap-2 px-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tk-gold-soft)] px-3 py-1 text-[11px] font-extrabold text-[var(--tk-accent-text)]">
              <Sparkles className="h-3.5 w-3.5" />
              ویترین دیجیتال نمایشگاه
            </span>
            <h2 id="tk-catalog-title" className="mt-2.5 text-2xl font-black text-[var(--tk-text)] sm:text-3xl">
              کلکسیون فرش‌های ترکاشوند
            </h2>
            <p className="mt-1.5 text-[13px] leading-6 text-[var(--tk-text-muted)]">
              طرح دلخواهتان را انتخاب کنید و قیمت روز و موجودی را با یک لمس در واتساپ بپرسید.
            </p>
          </div>
          <p className="text-xs font-semibold text-[var(--tk-text-muted)]" aria-live="polite">
            نمایش {toPersianDigits(filtered.length)} طرح از {toPersianDigits(RUG_PRODUCTS.length)}
          </p>
        </div>

        {/* Category tabs — horizontally scrollable on mobile */}
        <div
          role="tablist"
          aria-label="دسته‌بندی فرش‌ها"
          className="tk-no-scrollbar -mx-3 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-1"
        >
          {categoryTabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`${pillBase} ${
                  active
                    ? "border-transparent bg-[var(--tk-primary)] text-[var(--tk-on-primary)] shadow-[0_8px_18px_-8px_var(--tk-shadow)]"
                    : "border-[var(--tk-border)] bg-[var(--tk-surface)] text-[var(--tk-text)] hover:border-[var(--tk-gold)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Shaaneh quick filter */}
        <div
          aria-label="فیلتر شانه"
          className="tk-no-scrollbar -mx-3 mt-2.5 flex items-center gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-1"
        >
          <Layers className="h-4 w-4 shrink-0 text-[var(--tk-gold)]" aria-hidden="true" />
          {RUG_SHAANEH_FILTERS.map((f) => {
            const active = shaaneh === f.id;
            return (
              <button
                key={String(f.id)}
                type="button"
                aria-pressed={active}
                onClick={() => setShaaneh(f.id)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all active:scale-95 sm:text-xs ${
                  active
                    ? "border-[var(--tk-gold)] bg-[var(--tk-gold-soft)] text-[var(--tk-accent-text)]"
                    : "border-transparent bg-[var(--tk-surface-muted)] text-[var(--tk-text-muted)] hover:text-[var(--tk-text)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 2} />
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-[var(--tk-border)] bg-[var(--tk-surface)] px-6 py-12 text-center">
            <SearchX className="h-10 w-10 text-[var(--tk-gold)]" />
            <p className="mt-3 text-sm font-bold">طرحی با این ترکیب فیلتر در ویترین نیست.</p>
            <p className="mt-1 text-xs text-[var(--tk-text-muted)]">
              موجودی انبار گسترده‌تر است؛ در واتساپ بپرسید.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setShaaneh("all");
              }}
              className="mt-4 rounded-full bg-[var(--tk-primary)] px-5 py-2 text-xs font-extrabold text-[var(--tk-on-primary)]"
            >
              نمایش همه طرح‌ها
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product, priority }: { product: RugProduct; priority: boolean }) {
  const isInquiry = !product.priceFrom;

  return (
    <article className="group flex flex-col overflow-hidden rounded-[26px] border border-[var(--tk-border)] bg-[var(--tk-surface)] p-2.5 shadow-[0_14px_34px_-22px_var(--tk-shadow)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--tk-gold)] hover:shadow-[0_22px_44px_-22px_var(--tk-shadow)] sm:p-3">
      {/* 3:4 rug image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px]">
        <CarpetImagePlaceholder
          image={product.image}
          priority={priority}
          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 360px"
          imageClassName="transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={`absolute right-3 top-3 z-[2] rounded-full border px-2.5 py-1 text-[10px] font-black shadow-sm sm:text-[11px] ${BADGE_STYLES[product.badge]}`}
        >
          {product.badge}
        </span>
        <span className="absolute left-3 top-3 z-[2] rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
          {product.shaaneh}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-1.5 pt-3.5">
        <span className="text-[11px] font-bold text-[var(--tk-accent-text)] opacity-80">{getRugCategoryLabel(product.category)}</span>
        <h3 className="mt-1 text-[17px] font-black leading-7 text-[var(--tk-text)]">{product.title}</h3>
        <p className="mt-1 line-clamp-2 text-[12px] leading-6 text-[var(--tk-text-muted)]">{product.description}</p>

        <ul className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold text-[var(--tk-text)]">
          <li className="inline-flex items-center gap-1 rounded-full bg-[var(--tk-surface-muted)] px-2.5 py-1">
            <Layers className="h-3 w-3 text-[var(--tk-gold)]" />
            {product.shaaneh}
          </li>
          <li className="inline-flex items-center gap-1 rounded-full bg-[var(--tk-surface-muted)] px-2.5 py-1">
            <Ruler className="h-3 w-3 text-[var(--tk-gold)]" />
            {product.sizes}
          </li>
          <li className="inline-flex items-center gap-1 rounded-full bg-[var(--tk-surface-muted)] px-2.5 py-1">
            <Palette className="h-3 w-3 text-[var(--tk-gold)]" />
            {product.colorway}
          </li>
        </ul>

        <div className="mt-auto pt-4">
          <div className="mb-2.5 flex items-center justify-between rounded-2xl border border-[var(--tk-border)] px-3 py-2">
            <span className="text-[11px] font-semibold text-[var(--tk-text-muted)]">
              {isInquiry ? "قیمت:" : "قیمت از:"}
            </span>
            <span className={`text-sm font-black ${isInquiry ? "text-[var(--tk-text)]" : "text-[var(--tk-accent-text)]"}`}>
              {product.price}
            </span>
          </div>

          <div className="flex items-stretch gap-2">
            <a
              href={buildRugProductWhatsAppUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--tk-primary)] px-3 text-center text-[12px] font-extrabold leading-5 text-[var(--tk-on-primary)] shadow-[0_10px_22px_-12px_var(--tk-shadow)] transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <FaWhatsapp className="h-4 w-4 shrink-0" />
              استعلام قیمت و موجودی در واتساپ
            </a>
            <a
              href={`tel:${RUG_STORE_INFO.phoneTel}`}
              aria-label={`تماس برای ${product.title}`}
              className="inline-flex w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--tk-border)] text-[var(--tk-text)] transition-colors hover:border-[var(--tk-gold)] hover:text-[var(--tk-gold)]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={RUG_STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="مشاهده در اینستاگرام"
              className="hidden w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--tk-border)] text-[var(--tk-text)] transition-colors hover:border-[var(--tk-gold)] hover:text-[var(--tk-gold)] min-[380px]:inline-flex"
            >
              <FaInstagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
