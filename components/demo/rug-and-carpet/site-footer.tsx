import React from "react";
import { MapPin, Phone } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import { OrnamentDivider, PersianPattern, ToranjMedallion } from "@/components/demo/rug-and-carpet/persian-ornament";
import {
  buildRugWhatsAppUrl,
  RUG_CATEGORIES,
  RUG_GENERAL_WHATSAPP_MESSAGE,
  RUG_STORE_INFO,
} from "@/lib/rug-and-carpet";

export function SiteFooter() {
  const info = RUG_STORE_INFO;

  return (
    <footer className="px-3 pb-4 pt-14 sm:px-6 sm:pb-6 sm:pt-20">
      <div
        className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[28px] px-6 pb-6 pt-10 text-[#F5EFE6] sm:rounded-[36px] sm:px-10 sm:pt-12"
        style={{ background: "linear-gradient(165deg, #3D0B17 0%, #24100F 55%, #140A0A 100%)" }}
      >
        <PersianPattern color="rgba(217,176,97,0.06)" size={64} className="-z-10" />

        <div className="grid grid-cols-1 gap-9 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9B061]/15 text-[#D9B061] ring-1 ring-[#D9B061]/30">
                <ToranjMedallion className="h-7 w-7" />
              </span>
              <div>
                <p className="text-lg font-black">{info.name}</p>
                <p className="text-[11px] text-[#E9CB8C]">{info.slogan}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-[13px] leading-7 text-[#F5EFE6]/65">{info.footerAbout}</p>
          </div>

          {/* Collections (in-page anchors only) */}
          <div>
            <p className="text-sm font-black text-[#E9CB8C]">کلکسیون‌ها</p>
            <OrnamentDivider className="mt-2 text-[#D9B061]/70" />
            <ul className="mt-3 flex flex-col gap-2.5 text-[13px] text-[#F5EFE6]/75">
              {RUG_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <a href="#catalog" className="transition-colors hover:text-[#D9B061]">
                    {c.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-[#D9B061]">
                  آدرس و ساعات کاری
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-black text-[#E9CB8C]">در ارتباط باشیم</p>
            <OrnamentDivider className="mt-2 text-[#D9B061]/70" />
            <ul className="mt-3 flex flex-col gap-3 text-[13px] text-[#F5EFE6]/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D9B061]" />
                <span className="leading-6">{info.address}</span>
              </li>
              <li>
                <a href={`tel:${info.phoneTel}`} className="inline-flex items-center gap-2 hover:text-[#D9B061]">
                  <Phone className="h-4 w-4 text-[#D9B061]" />
                  <span className="[direction:ltr]">{info.phoneDisplay}</span>
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a
                href={buildRugWhatsAppUrl(RUG_GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساپ شهر فرش ترکاشوند"
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 transition-colors hover:bg-[#D9B061] hover:text-[#2A0E15]"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
              <a
                href={info.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام شهر فرش ترکاشوند"
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 transition-colors hover:bg-[#D9B061] hover:text-[#2A0E15]"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href={`tel:${info.phoneTel}`}
                aria-label="تماس تلفنی"
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 transition-colors hover:bg-[#D9B061] hover:text-[#2A0E15]"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center text-[11px] text-[#F5EFE6]/50 sm:flex-row sm:text-right">
          <p>{info.copyright}</p>
          <a href="#top" className="transition-colors hover:text-[#D9B061]">
            بازگشت به بالا ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
