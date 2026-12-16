import React from "react";
import { ArrowDownLeft, Gem, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { CarpetImagePlaceholder } from "@/components/demo/rug-and-carpet/carpet-image-placeholder";
import { OrnamentDivider, PersianPattern } from "@/components/demo/rug-and-carpet/persian-ornament";
import {
  buildRugWhatsAppUrl,
  RUG_GENERAL_WHATSAPP_MESSAGE,
  RUG_STATS,
  RUG_STORE_INFO,
} from "@/lib/rug-and-carpet";

export function HeroSection() {
  const featured = RUG_STORE_INFO.heroFeatured;

  return (
    <section id="top" aria-label="معرفی شهر فرش ترکاشوند" className="scroll-mt-20 px-3 pt-3 sm:px-6 sm:pt-6">
      <div className="mx-auto max-w-6xl">
        {/* ---------------------------- Dark hero card ---------------------------- */}
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[var(--tk-hero)] text-[var(--tk-hero-text)] shadow-[0_24px_60px_-28px_var(--tk-shadow)] sm:rounded-[36px]">
          {/* Background image slot */}
          <CarpetImagePlaceholder
            image={RUG_STORE_INFO.heroBackground}
            tone="dark"
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            labelPlacement="top"
            hideMedallion
            className="-z-10"
          />
          {/* Legibility overlays */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(26,10,13,0.55) 0%, rgba(26,10,13,0.88) 45%, rgba(20,8,10,0.97) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden md:block"
            style={{
              background:
                "linear-gradient(270deg, rgba(20,8,10,0.96) 0%, rgba(38,12,19,0.84) 48%, rgba(58,16,28,0.4) 100%)",
            }}
          />
          <PersianPattern color="rgba(217,176,97,0.07)" size={64} className="-z-10" />
          <div
            aria-hidden="true"
            className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#7A1E32] opacity-40 blur-3xl"
          />

          <div className="grid grid-cols-1 gap-8 px-5 pb-20 pt-12 sm:px-10 sm:pb-24 sm:pt-14 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-10 md:px-12 md:pb-28 md:pt-16 lg:px-16">
            {/* Copy */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B061]/40 bg-[#D9B061]/10 px-3 py-1.5 text-[11px] font-bold text-[#E9CB8C] sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                {RUG_STORE_INFO.heroKicker}
              </span>

              <h1 className="mt-4 text-[34px] font-black leading-[1.25] tracking-tight min-[400px]:text-[38px] sm:text-5xl lg:text-[60px] lg:leading-[1.15]">
                {RUG_STORE_INFO.heroHeadline}
              </h1>

              <OrnamentDivider className="mt-4 text-[#D9B061]" />

              <p className="mt-4 max-w-lg text-sm font-medium leading-7 text-[#F5EFE6]/80 sm:text-base sm:leading-8">
                {RUG_STORE_INFO.heroTagline[0]}
                <br className="hidden sm:block" /> {RUG_STORE_INFO.heroTagline[1]}
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                <a
                  href="#catalog"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#D9B061] px-6 text-sm font-black text-[#2A0E15] shadow-[0_10px_24px_-10px_rgba(217,176,97,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#E4C07A] active:scale-[0.98]"
                >
                  {RUG_STORE_INFO.heroPrimaryCta}
                  <ArrowDownLeft className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={buildRugWhatsAppUrl(RUG_GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 text-sm font-extrabold text-[#F5EFE6] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/15 active:scale-[0.98]"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" />
                  {RUG_STORE_INFO.heroSecondaryCta}
                </a>
              </div>
            </div>

            {/* Floating featured-rug preview */}
            <div className="md:flex md:justify-center">
              {/* Mobile: compact horizontal card */}
              <div className="flex items-center gap-3.5 rounded-3xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-md md:hidden">
                <div className="relative aspect-[3/4] w-[84px] shrink-0 overflow-hidden rounded-2xl ring-1 ring-[#D9B061]/40">
                  <CarpetImagePlaceholder image={featured.image} tone="dark" sizes="96px" hideLabel />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#E9CB8C]">
                    <Gem className="h-3 w-3" />
                    {featured.caption}
                  </span>
                  <p className="mt-1 truncate text-base font-black">{featured.title}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-bold">
                    <span className="rounded-full bg-white/10 px-2 py-0.5">{featured.shaaneh}</span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5">{featured.density}</span>
                  </div>
                  <p dir="ltr" className="mt-1.5 truncate text-right font-sans text-[9px] text-white/40">
                    {featured.image.src.split("/").pop()} • {featured.image.aspect}
                  </p>
                </div>
              </div>

              {/* Desktop: tall tilted floating card */}
              <div className="relative hidden w-full max-w-[290px] md:block">
                <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-[28px] border border-[#D9B061]/30" />
                <div className="relative -rotate-2 rounded-[28px] border border-white/10 bg-white/[0.07] p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform duration-500 hover:rotate-0">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] ring-1 ring-[#D9B061]/40">
                    <CarpetImagePlaceholder image={featured.image} tone="dark" sizes="290px" priority />
                    <span className="absolute right-3 top-3 z-[2] rounded-full bg-[#D9B061] px-2.5 py-1 text-[10px] font-black text-[#2A0E15]">
                      {featured.caption}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-3">
                    <p className="truncate text-base font-black">{featured.title}</p>
                    <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-[#E9CB8C]">
                      {featured.shaaneh}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------ Overlapping trust bar ------------------------ */}
        <div className="relative z-10 mx-3 -mt-11 sm:mx-10 md:-mt-14 lg:mx-auto lg:max-w-3xl">
          <dl className="grid grid-cols-3 divide-x divide-x-reverse divide-[var(--tk-border)] rounded-3xl border border-[var(--tk-border)] bg-[var(--tk-surface)] py-4 shadow-[0_18px_40px_-20px_var(--tk-shadow)] sm:rounded-[28px] sm:py-6">
            {RUG_STATS.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center justify-center gap-0.5 px-1 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-xl font-black text-[var(--tk-accent-text)] [direction:ltr] sm:text-3xl">
                  {stat.value}
                </dd>
                <dd className="text-[11px] font-semibold text-[var(--tk-text-muted)] sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
