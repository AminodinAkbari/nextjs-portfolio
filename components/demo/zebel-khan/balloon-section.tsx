import React from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle, PartyPopper, Sparkles } from "lucide-react";

import {
  DaisySticker,
  ScallopDivider,
} from "@/components/demo/zebel-khan/decorative-accents";
import {
  BALLOON_GALLERY,
  BALLOON_PACKAGES,
  BALLOON_SECTION_INFO,
  buildWhatsAppUrl,
} from "@/lib/zebel-khan";

export function BalloonSection() {
  return (
    <section id="balloons" className="scroll-mt-14">
      {/* Studio Madrid Iconic Scalloped Mint Top Wave */}
      <ScallopDivider fill="#8AD3C5" />

      <div className="relative overflow-hidden bg-[#8AD3C5] px-3.5 py-8 sm:px-6 sm:py-12">
        {/* Inner Blush/White Studio Card Container matching Reference Image */}
        <div className="relative mx-auto max-w-6xl rounded-[28px] border-4 border-white bg-[#FFF6FA] p-4 shadow-[0_18px_40px_-16px_rgba(32,90,80,0.28)] sm:rounded-[34px] sm:p-7">
          <DaisySticker
            petalColor="#8E94DF"
            className="pointer-events-none absolute -top-5 left-5 hidden h-12 w-12 sm:block"
          />

          {/* Header */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F8C4DA] bg-white px-3 py-1 text-[11px] font-extrabold text-[#D94D88]">
              <PartyPopper className="h-3.5 w-3.5" />
              <span>{BALLOON_SECTION_INFO.eyebrow}</span>
            </div>

            <h2 className="mt-2.5 text-xl font-black leading-snug text-[#2B2752] sm:text-2xl lg:text-[26px]">
              {BALLOON_SECTION_INFO.title}
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#59537A] sm:text-sm sm:leading-7">
              {BALLOON_SECTION_INFO.description}
            </p>
          </div>

          {/* Photo Gallery Strip of Birthday/Event Balloon Setups */}
          <div className="zebel-no-scrollbar -mx-1 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {BALLOON_GALLERY.map((item, idx) => {
              const frameColors = [
                "bg-[#8B91DC]",
                "bg-[#F493BE]",
                "bg-[#79CBBc]",
              ];
              const frameBg = frameColors[idx % frameColors.length];

              return (
                <div
                  key={item.id}
                  className={`relative w-[78%] shrink-0 snap-center rounded-[22px] ${frameBg} p-2.5 shadow-sm sm:w-[60%] md:w-auto`}
                >
                  {/* Subtle Polka-Dot Frame Corner Accents inspired by Studio Madrid Collection Cards */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border-2 border-white bg-white">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 75vw, 32vw"
                      className="object-cover"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-black text-[#2B2752] shadow-sm">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-2 px-1 text-center text-xs font-extrabold text-white sm:text-[13px]">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 3 Simple Package Cards */}
          <div className="mt-6 grid gap-3.5 md:grid-cols-3 sm:gap-4">
            {BALLOON_PACKAGES.map((pkg) => {
              const inquiryUrl = buildWhatsAppUrl(pkg.whatsappMessage);

              return (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-[24px] border-2 bg-white p-4 shadow-sm transition-transform hover:-translate-y-0.5 sm:p-5"
                  style={{
                    borderColor: pkg.accentBorder,
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-[#2B2752]"
                        style={{ backgroundColor: pkg.accentBg }}
                      >
                        <Sparkles className="h-3 w-3" />
                        {pkg.badgeText}
                      </span>
                      <span className="text-[11px] font-bold text-[#6F6A92]">
                        {pkg.priceHint}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-black text-[#2B2752] sm:text-lg">
                      {pkg.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#6C678E]">
                      {pkg.subtitle}
                    </p>

                    <ul className="mt-3.5 space-y-2 border-t border-[#F2EEF9] pt-3">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-5 text-[#47426B]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: pkg.buttonBg }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={inquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex h-11 w-full items-center justify-center gap-1.5 rounded-2xl px-3 text-xs font-extrabold text-white shadow-sm transition-opacity hover:opacity-95 active:scale-[0.98]"
                    style={{ backgroundColor: pkg.buttonBg }}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>استعلام تاریخ و قیمت در واتساپ</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Scallop Wave Transition back to Cream/White */}
      <ScallopDivider fill="#8AD3C5" flip />
    </section>
  );
}
