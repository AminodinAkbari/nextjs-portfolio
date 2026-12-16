import React from "react";
import { Instagram, MessageCircle, Phone, Sparkles } from "lucide-react";

import { buildWhatsAppUrl, ZEBEL_STORE_INFO } from "@/lib/zebel-khan";

export function StickyHeader() {
  const generalWhatsAppUrl = buildWhatsAppUrl(
    "سلام زبل خان! از طریق سایت ویترین دیجیتال پیام می‌دم و می‌خواستم راهنمایی بگیرم."
  );

  return (
    <>
      {/* Studio Madrid-inspired Mint Top Announcement Strip */}
      <div className="bg-[#88D4C6] px-3 py-1.5 text-center text-[11px] font-bold text-[#1F4A43] sm:text-xs">
        <p className="mx-auto flex max-w-6xl items-center justify-center gap-1.5 truncate">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#1F4A43]" />
          <span className="truncate">{ZEBEL_STORE_INFO.topAnnouncement}</span>
        </p>
      </div>

      {/* Compact Mobile-First Sticky Header */}
      <header className="sticky top-0 z-40 border-b-2 border-[#E6E8FA] bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-10px_rgba(125,131,214,0.28)]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-16 sm:px-6">
          {/* Playful Multi-Pastel Brand Identity */}
          <a
            href="#top"
            className="group flex items-center gap-2 focus-visible:outline-none"
            aria-label={ZEBEL_STORE_INFO.name}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border-2 border-[#FCE0EC] bg-gradient-to-br from-[#FDE5F0] via-[#EEF0FD] to-[#E5F7F3] text-base font-black text-[#E35D96] shadow-sm transition-transform group-hover:scale-105">
              ز
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-tight text-[#2B2752] sm:text-xl">
                  زبل{" "}
                  <span className="text-[#E65C97]">خـان</span>
                </span>
                <span className="hidden rounded-full bg-[#EEF0FD] px-2 py-0.5 text-[10px] font-extrabold text-[#6E75C9] sm:inline-block">
                  {ZEBEL_STORE_INFO.city}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-[#6F6B8D] sm:text-[11px]">
                فانتزی • پینترستی • بادکنک‌آرایی
              </span>
            </div>
          </a>

          {/* Quick Actions: Instagram + Call / WhatsApp CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <a
              href={ZEBEL_STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="صفحه اینستاگرام زبل خان"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-[#FAD3E4] bg-[#FFF2F7] px-2.5 text-xs font-bold text-[#D94F8A] transition-all hover:border-[#F383B2] hover:bg-[#FCE4EE] active:scale-95 sm:h-10 sm:px-3.5"
            >
              <Instagram className="h-4 w-4 shrink-0" />
              <span className="hidden xs:inline sm:inline">اینستاگرام</span>
            </a>

            <a
              href={`tel:${ZEBEL_STORE_INFO.phoneTel}`}
              aria-label="تماس تلفنی با زبل خان"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#D7F0EB] bg-[#EBF9F6] text-[#2F8577] transition-all hover:border-[#7ECEBF] hover:bg-[#DCF4EF] active:scale-95 sm:h-10 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-xs sm:font-bold"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">تماس سریع</span>
            </a>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#7E84D6] px-3 text-xs font-extrabold text-white shadow-[0_4px_12px_-3px_rgba(126,132,214,0.65)] transition-all hover:bg-[#6D73C7] active:scale-95 sm:h-10 sm:px-4"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>واتساپ</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
