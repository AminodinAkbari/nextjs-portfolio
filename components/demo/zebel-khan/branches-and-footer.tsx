import React from "react";
import {
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
} from "lucide-react";

import {
  AsteriskFlower,
  HeartSticker,
  ScallopDivider,
} from "@/components/demo/zebel-khan/decorative-accents";
import {
  buildWhatsAppUrl,
  ZEBEL_BRANCHES,
  ZEBEL_STORE_INFO,
} from "@/lib/zebel-khan";

export function BranchesAndFooter() {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    "سلام زبل خان! برای خرید حضوری یا سفارش از شعبه‌ها سوال داشتم."
  );

  return (
    <>
      {/* Branches, Hours & Instagram Banner Section */}
      <section id="branches" className="bg-[#FFFDFB] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
          {/* Heading */}
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE7F1] px-3.5 py-1 text-[11px] font-extrabold text-[#D84C87]">
              <MapPin className="h-3.5 w-3.5" />
              <span>خرید حضوری در ملایر</span>
            </span>
            <h2 className="mt-2 text-xl font-black text-[#2B2752] sm:text-2xl">
              شعبه‌های فروشگاه زبل خان
            </h2>
            <p className="mt-1 text-xs text-[#6B668E] sm:text-sm">
              هر دو شعبه زبل خان با تنوع کامل منتظر حضور گرم شماست
            </p>
          </div>

          {/* Two Branch Cards */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {ZEBEL_BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="flex flex-col justify-between rounded-[26px] border-2 border-[#ECE8F8] bg-white p-4 shadow-[0_10px_28px_-14px_rgba(110,104,168,0.22)] sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: branch.cardTint,
                        color: branch.accentColor,
                      }}
                    >
                      {branch.badge}
                    </span>
                    <span className="text-[11px] font-bold text-[#837EA7]">
                      ملایر
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-black text-[#2B2752]">
                    {branch.name}
                  </h3>

                  <div className="mt-3 flex items-start gap-2 rounded-2xl bg-[#FAF8FF] p-3 text-xs font-bold leading-6 text-[#3E3A63] sm:text-sm">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ color: branch.accentColor }}
                    />
                    <span>{branch.address}</span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2 px-1 text-xs text-[#68638A]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#7E84D6]" />
                    <span>{branch.hours}</span>
                  </div>
                </div>

                {/* Actions: Map Navigation + Clickable Phone Number */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl text-xs font-extrabold text-white shadow-sm transition-opacity hover:opacity-95 active:scale-[0.98]"
                    style={{ backgroundColor: branch.accentColor }}
                  >
                    <Navigation className="h-3.5 w-3.5 shrink-0" />
                    <span>مسیریابی</span>
                  </a>

                  <a
                    href={`tel:${branch.phoneTel}`}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl border-2 border-[#E7E4F6] bg-white px-2 text-xs font-extrabold text-[#2B2752] transition-colors hover:border-[#7E84D6] hover:bg-[#F5F6FE] active:scale-[0.98]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#6870C6]" />
                    <span dir="ltr">{branch.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Opening Hours Summary Card */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-[24px] border-2 border-[#E2F4F0] bg-[#F1FBF9] p-4 text-center sm:flex-row sm:px-6 sm:text-right">
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#88D4C6] text-[#1D4B43]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-black text-[#1F4B44]">
                  {ZEBEL_STORE_INFO.workingHoursTitle}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#366B62]">
                  {ZEBEL_STORE_INFO.workingHoursMorning} •{" "}
                  {ZEBEL_STORE_INFO.workingHoursEvening}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#2E7A6D] shadow-sm">
              {ZEBEL_STORE_INFO.workingHoursNote}
            </span>
          </div>

          {/* Studio Madrid-Inspired Pastel Pink Framed Instagram Banner */}
          <div className="relative mt-7 overflow-hidden rounded-[28px] bg-[#F594C1] p-2.5 shadow-[0_16px_34px_-14px_rgba(231,97,154,0.48)] sm:mt-9 sm:p-3.5">
            <AsteriskFlower
              color="#B8E25F"
              className="pointer-events-none absolute left-4 top-3 h-8 w-8 opacity-90"
            />
            <HeartSticker
              color="#FFFFFF"
              className="pointer-events-none absolute bottom-3 right-5 h-6 w-6 opacity-40"
            />

            <div className="relative flex flex-col items-center justify-between gap-4 rounded-[22px] border-2 border-white/90 bg-gradient-to-l from-[#FDE7F1] via-[#FFF4F9] to-[#EEF0FD] px-5 py-6 text-center md:flex-row md:px-8 md:text-right">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#D94D88] shadow-sm">
                  <Sparkles className="h-3 w-3" />
                  <span dir="ltr">{ZEBEL_STORE_INFO.instagramHandle}</span>
                </span>
                <h3 className="mt-2 text-lg font-black text-[#2B2752] sm:text-xl">
                  {ZEBEL_STORE_INFO.instagramBannerTitle}
                </h3>
                <p className="mt-1 max-w-xl text-xs leading-6 text-[#5B567E] sm:text-sm">
                  {ZEBEL_STORE_INFO.instagramBannerSubtext}
                </p>
              </div>

              <a
                href={ZEBEL_STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#7E84D6] px-6 text-xs font-black text-white shadow-[0_6px_16px_-4px_rgba(126,132,214,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#6B71C6] active:scale-95 sm:text-sm"
              >
                <Instagram className="h-4 w-4" />
                <span>{ZEBEL_STORE_INFO.instagramCtaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Independent Zebel Khan Footer */}
      <div className="pt-2">
        <ScallopDivider fill="#FDE4EF" />
        <footer className="bg-[#FDE4EF] pb-8 pt-4 text-[#3B3663]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-center justify-between gap-4 border-b border-[#F6C5DC] pb-5 text-center sm:flex-row sm:text-right">
              <div>
                <div className="text-lg font-black text-[#2B2752]">
                  فروشگاه <span className="text-[#E35792]">زبل خان</span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#5E5882]">
                  {ZEBEL_STORE_INFO.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href={ZEBEL_STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white bg-white/90 px-3.5 text-xs font-extrabold text-[#D94D88] shadow-sm transition-colors hover:bg-white"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>اینستاگرام</span>
                </a>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white bg-[#7E84D6] px-3.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#6D73C7]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>سفارش در واتساپ</span>
                </a>
                <a
                  href={`tel:${ZEBEL_STORE_INFO.phoneTel}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white bg-[#88D4C6] px-3.5 text-xs font-extrabold text-[#1D4B43] shadow-sm transition-colors hover:bg-[#77C8B9]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>تماس</span>
                </a>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center justify-between gap-2 text-center text-[11px] font-semibold text-[#6E6892] sm:flex-row">
              <p>
                شعبه ۱: خیابان سعدی، روبروی پارکینگ راستان • شعبه ۲: ابتدای میدان
                جهاد، نبش همسایه خوب
              </p>
              <p>تمامی حقوق برای فروشگاه زبل خان محفوظ است.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
