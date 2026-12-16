import React from "react";
import { ArrowUpLeft, Check, Crown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { CarpetImagePlaceholder } from "@/components/demo/rug-and-carpet/carpet-image-placeholder";
import { OrnamentDivider, PersianPattern } from "@/components/demo/rug-and-carpet/persian-ornament";
import { buildRugWhatsAppUrl, RUG_SPOTLIGHT, RUG_TWIN_PROMOS, type RugTwinPromo } from "@/lib/rug-and-carpet";

const VARIANT_STYLES: Record<
  RugTwinPromo["variant"],
  { background: string; kicker: string; cta: string; check: string }
> = {
  burgundy: {
    background: "linear-gradient(150deg, #6B1A2C 0%, #5A1424 45%, #3D0B17 100%)",
    kicker: "bg-[#D9B061]/15 text-[#E9CB8C] border-[#D9B061]/30",
    cta: "bg-[#F5EFE6] text-[#3D0B17] hover:bg-white",
    check: "bg-[#D9B061] text-[#3D0B17]",
  },
  emerald: {
    background: "linear-gradient(150deg, #155446 0%, #0F3D33 45%, #082A23 100%)",
    kicker: "bg-[#D9B061]/15 text-[#E9CB8C] border-[#D9B061]/30",
    cta: "bg-[#D9B061] text-[#082A23] hover:bg-[#E4C07A]",
    check: "bg-[#F5EFE6] text-[#0F3D33]",
  },
};

export function PromoBanners() {
  return (
    <section aria-label="پیشنهادهای ویژه شهر فرش ترکاشوند" className="px-3 pt-14 sm:px-6 sm:pt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:gap-6">
        {/* ----------------------------- Twin promo cards ----------------------------- */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {RUG_TWIN_PROMOS.map((promo) => {
            const v = VARIANT_STYLES[promo.variant];
            return (
              <article
                key={promo.id}
                className="relative isolate grid grid-cols-1 gap-5 overflow-hidden rounded-[28px] p-4 text-[#F5EFE6] shadow-[0_22px_48px_-26px_var(--tk-shadow)] sm:grid-cols-[1.1fr_0.9fr] sm:items-center sm:p-5 md:grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]"
                style={{ background: v.background }}
              >
                <PersianPattern color="rgba(217,176,97,0.09)" size={44} className="-z-10" />

                <div className="order-2 px-1.5 pb-1.5 sm:order-1 sm:py-2 md:order-2 lg:order-1">
                  <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-bold ${v.kicker}`}>
                    {promo.kicker}
                  </span>
                  <h3 className="mt-3 text-xl font-black leading-8 sm:text-2xl sm:leading-9">{promo.headline}</h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {promo.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-[13px] font-bold">
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${v.check}`}>
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs leading-6 text-[#F5EFE6]/70">{promo.description}</p>
                  <a
                    href={buildRugWhatsAppUrl(promo.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-black transition-all hover:-translate-y-0.5 active:scale-95 ${v.cta}`}
                  >
                    <FaWhatsapp className="h-4 w-4 shrink-0" />
                    {promo.ctaLabel}
                  </a>
                </div>

                <div className="relative order-1 aspect-[4/3] w-full overflow-hidden rounded-[20px] ring-1 ring-white/15 sm:order-2 md:order-1 lg:order-2">
                  <CarpetImagePlaceholder image={promo.image} tone="dark" sizes="(max-width: 768px) 92vw, 300px" />
                </div>
              </article>
            );
          })}
        </div>

        {/* ------------------------- Full-width spotlight card ------------------------- */}
        <article className="rounded-[32px] border border-[var(--tk-gold)] bg-[var(--tk-surface)] p-2 shadow-[0_26px_56px_-30px_var(--tk-shadow)] sm:rounded-[40px] sm:p-2.5">
          <div className="grid grid-cols-1 overflow-hidden rounded-[26px] md:grid-cols-2 sm:rounded-[32px]">
            <div className="relative aspect-[16/10] w-full md:order-2 md:aspect-auto md:min-h-[380px]">
              <CarpetImagePlaceholder image={RUG_SPOTLIGHT.image} tone="dark" sizes="(max-width: 768px) 96vw, 560px" />
            </div>

            <div
              className="relative isolate flex flex-col items-start justify-center px-6 py-9 text-[#F5EFE6] sm:px-10 md:order-1 md:px-12 md:py-12"
              style={{ background: "linear-gradient(160deg, var(--tk-hero) 0%, var(--tk-hero-deep) 100%)" }}
            >
              <PersianPattern color="rgba(217,176,97,0.07)" size={60} className="-z-10" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9B061] px-3 py-1 text-[11px] font-black text-[#2A0E15]">
                <Crown className="h-3.5 w-3.5" />
                {RUG_SPOTLIGHT.kicker}
              </span>
              <h3 className="mt-4 text-[26px] font-black leading-[1.4] sm:text-3xl lg:text-4xl">
                {RUG_SPOTLIGHT.headline}
              </h3>
              <OrnamentDivider className="mt-3 text-[#D9B061]" />
              <div className="mt-3 space-y-1 text-[13px] leading-7 text-[#F5EFE6]/75 sm:text-sm">
                {RUG_SPOTLIGHT.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <a
                href={buildRugWhatsAppUrl(RUG_SPOTLIGHT.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-[#F5EFE6] px-6 text-sm font-black text-[#3D0B17] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)] transition-all hover:-translate-y-0.5 hover:bg-white active:scale-95"
              >
                {RUG_SPOTLIGHT.ctaLabel}
                <ArrowUpLeft className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
