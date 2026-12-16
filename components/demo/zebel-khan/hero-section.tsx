import React from "react";
import Image from "next/image";
import { ArrowDownLeft, PartyPopper, Sparkles } from "lucide-react";

import {
  AsteriskFlower,
  DaisySticker,
  HeartSticker,
} from "@/components/demo/zebel-khan/decorative-accents";
import { ZEBEL_STORE_INFO } from "@/lib/zebel-khan";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FDE4EF] pt-5 sm:pt-8"
    >
      {/* Top Periwinkle Ribbon Bar Accent (matching Studio Madrid nav bar accent) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-[#8E94DF] via-[#F384B3] to-[#86D3C4]"
      />

      {/* Soft Pastel Confetti Background Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 h-36 w-36 rounded-full bg-white/45 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 bottom-10 h-40 w-40 rounded-full bg-[#DCE0FA]/60 blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-4 pb-7 sm:px-6 sm:pb-10">
        <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
          {/* Text & CTAs (Mobile-First Compact Stack) */}
          <div className="relative z-10 text-center md:col-span-7 md:text-right">
            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 px-3 py-1 text-[11px] font-extrabold text-[#6E75C9] shadow-sm sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#E85E98]" />
              <span>{ZEBEL_STORE_INFO.heroHeadlineTop}</span>
            </div>

            <h1 className="mt-3 text-2xl font-black leading-[1.35] tracking-tight text-[#2B2752] sm:text-3xl lg:text-4xl">
              فروشگاه{" "}
              <span className="inline-block rounded-2xl bg-white px-2.5 py-0.5 text-[#E65B96] shadow-[0_3px_0_#F6B7D2]">
                زبل خان
              </span>
              <span className="mt-1.5 block text-[19px] font-extrabold text-[#4B4778] sm:text-2xl lg:text-[28px]">
                لوازم تحریر فانتزی، تراول ماگ، کوله‌پشتی و کادویی پینترستی
              </span>
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-[#5B557D] sm:text-sm sm:leading-7 md:mx-0">
              {ZEBEL_STORE_INFO.heroSubtext}
            </p>

            {/* Two Primary CTA Buttons */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center md:justify-start">
              <a
                href="#catalog"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-white bg-[#F177AC] px-6 text-sm font-black text-white shadow-[0_6px_16px_-4px_rgba(232,93,152,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#E7619B] active:scale-[0.98]"
              >
                <span>{ZEBEL_STORE_INFO.heroPrimaryCta}</span>
                <ArrowDownLeft className="h-4 w-4" />
              </a>

              <a
                href="#balloons"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#7E84D6] bg-white px-6 text-sm font-extrabold text-[#5E65BD] shadow-[0_5px_14px_-5px_rgba(126,132,214,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#EEF0FD] active:scale-[0.98]"
              >
                <PartyPopper className="h-4 w-4 text-[#E7619B]" />
                <span>{ZEBEL_STORE_INFO.heroSecondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Studio Madrid-Inspired Tilted Polaroid Showcase Card */}
          <div className="relative mx-auto w-full max-w-[330px] md:col-span-5 md:max-w-[380px]">
            {/* Playful Floating Stickers matching Reference Image */}
            <HeartSticker
              color="#F384B3"
              className="pointer-events-none absolute -top-3 right-3 z-20 h-7 w-7 -rotate-12 drop-shadow-sm"
            />
            <AsteriskFlower
              color="#A9D84E"
              className="pointer-events-none absolute -left-2 top-5 z-20 h-9 w-9 rotate-12 drop-shadow-sm"
            />
            <DaisySticker
              petalColor="#959BE3"
              className="pointer-events-none absolute -bottom-3 -left-3 z-20 h-14 w-14 drop-shadow-md"
            />

            <div className="relative rotate-[-1.5deg] rounded-[26px] border-4 border-white bg-white p-2.5 shadow-[0_16px_36px_-14px_rgba(126,95,148,0.28)]">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#E8F8F4]">
                  <Image
                    src="/demo/zebel-khan/mug-1.jpg"
                    alt="تراول ماگ پاستلی زبل خان"
                    fill
                    sizes="(max-width: 768px) 150px, 180px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FDE8F2]">
                  <Image
                    src="/demo/zebel-khan/stationery-2.jpg"
                    alt="لوازم تحریر فانتزی پاستلی زبل خان"
                    fill
                    sizes="(max-width: 768px) 150px, 180px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#FFF5F9] px-3 py-2">
                <span className="text-[11px] font-extrabold text-[#4B4675] sm:text-xs">
                  کالکشن منتخب پینترستی ✨
                </span>
                <span className="rounded-full bg-[#88D4C6] px-2.5 py-0.5 text-[10px] font-black text-[#1E4B44]">
                  ۲ شعبه در ملایر
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Madrid-Inspired Lime Rule + Hot-Pastel-Pink Ribbon Strip */}
      <div className="border-t-4 border-[#AEDB52] bg-[#F58EC0] py-2 text-white">
        <div className="zebel-no-scrollbar mx-auto flex max-w-6xl items-center justify-start gap-4 overflow-x-auto whitespace-nowrap px-4 text-[11px] font-extrabold sm:justify-center sm:gap-6 sm:text-xs">
          {ZEBEL_STORE_INFO.marqueeItems.map((item, idx) => (
            <React.Fragment key={item}>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#FFF3B0]">★</span>
                <span>{item}</span>
              </span>
              {idx < ZEBEL_STORE_INFO.marqueeItems.length - 1 && (
                <span aria-hidden="true" className="opacity-60">
                  •
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
