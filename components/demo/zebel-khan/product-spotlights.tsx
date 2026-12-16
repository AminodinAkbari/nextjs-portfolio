"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpLeft, Sparkles } from "lucide-react";

import {
  ZEBEL_SPOTLIGHTS,
  type ZebelCategoryId,
} from "@/lib/zebel-khan";

export const ZEBEL_CATEGORY_SELECT_EVENT = "zebel:select-category";

export function ProductSpotlights() {
  const handleSelectCategory = (category: Exclude<ZebelCategoryId, "all">) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent<ZebelCategoryId>(ZEBEL_CATEGORY_SELECT_EVENT, {
          detail: category,
        })
      );
      const catalogEl = document.getElementById("catalog");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      aria-label="ویترین ویژه محصولات زبل خان"
      className="bg-[#FFFDFB] pb-10 pt-2 sm:pb-14 sm:pt-4"
    >
      <div className="flex flex-col gap-6 sm:gap-8">
        {ZEBEL_SPOTLIGHTS.map((banner) => {
          // On mobile (< md): photo always stacks on top (order-1), text panel underneath (order-2).
          // On desktop (md:grid-cols-2 in RTL):
          //   desktopImageSide === "left"  -> Text panel first (right column), Photo second (left column)
          //   desktopImageSide === "right" -> Photo first (right column), Text panel second (left column)
          const desktopPhotoOrder =
            banner.desktopImageSide === "right" ? "md:order-1" : "md:order-2";
          const desktopPanelOrder =
            banner.desktopImageSide === "right" ? "md:order-2" : "md:order-1";

          return (
            <div
              key={banner.id}
              className="w-full p-3.5 sm:p-5 md:p-7 lg:p-9"
              style={{ backgroundColor: banner.outerFrameBg }}
            >
              <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-[22px] shadow-[0_16px_38px_-16px_rgba(43,39,82,0.28)] sm:rounded-[26px] md:grid-cols-2">
                {/* Full-Bleed Lifestyle Product Photo (Top on Mobile, Alternating 50% on Desktop) */}
                <div
                  className={`order-1 ${desktopPhotoOrder} relative aspect-[4/3] w-full overflow-hidden bg-white sm:aspect-[16/11] md:aspect-auto md:min-h-[340px] lg:min-h-[390px]`}
                >
                  <Image
                    src={banner.imageSrc}
                    alt={banner.imageAlt}
                    fill
                    sizes="(max-width: 768px) 94vw, 48vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                {/* Solid Pastel Commercial Copy Block (Bottom on Mobile, Alternating 50% on Desktop) */}
                <div
                  className={`order-2 ${desktopPanelOrder} flex flex-col items-start justify-center px-5 py-7 sm:px-8 sm:py-9 md:px-10 md:py-11 lg:px-12`}
                  style={{
                    backgroundColor: banner.panelBg,
                    color: banner.textColor,
                  }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-sm sm:text-xs"
                    style={{
                      backgroundColor: banner.kickerBg,
                      color: banner.kickerText,
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>{banner.kicker}</span>
                  </span>

                  <h2 className="mt-3.5 text-xl font-black leading-snug tracking-tight sm:text-2xl lg:text-[28px] lg:leading-[1.35]">
                    {banner.headline}
                  </h2>

                  <p
                    className="mt-2.5 max-w-md text-xs font-medium leading-6 sm:text-sm sm:leading-7"
                    style={{ color: banner.subtextColor }}
                  >
                    {banner.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleSelectCategory(banner.targetCategory)}
                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-black shadow-[0_8px_20px_-6px_rgba(31,27,68,0.28)] transition-all hover:-translate-y-0.5 active:scale-95 sm:mt-6 sm:h-12 sm:px-7 sm:text-sm"
                    style={{
                      backgroundColor: banner.ctaBg,
                      color: banner.ctaText,
                    }}
                  >
                    <span>{banner.ctaLabel}</span>
                    <ArrowUpLeft className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
