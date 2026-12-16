import React from "react";
import { Clock3, MapPin, Navigation, Phone, Smartphone } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

import { CarpetImagePlaceholder } from "@/components/demo/rug-and-carpet/carpet-image-placeholder";
import { PersianPattern } from "@/components/demo/rug-and-carpet/persian-ornament";
import { RUG_STORE_INFO } from "@/lib/rug-and-carpet";

export function ShowroomContact() {
  const info = RUG_STORE_INFO;

  return (
    <section id="contact" aria-labelledby="tk-contact-title" className="scroll-mt-20 px-3 pt-14 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="px-1">
          <h2 id="tk-contact-title" className="text-2xl font-black sm:text-3xl">
            از نزدیک ببینید، با خیال راحت انتخاب کنید
          </h2>
          <p className="mt-1.5 text-[13px] leading-6 text-[var(--tk-text-muted)]">
            لمس بافت و دیدن رنگ واقعی فرش زیر نور روز، تجربه‌ای است که منتظر شماست.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Store info card */}
          <div className="flex flex-col overflow-hidden rounded-[28px] border border-[var(--tk-border)] bg-[var(--tk-surface)] shadow-[0_18px_40px_-26px_var(--tk-shadow)]">
            <div className="relative aspect-[16/9] w-full sm:aspect-[21/9] lg:aspect-[16/8]">
              <CarpetImagePlaceholder image={info.showroomImage} sizes="(max-width: 1024px) 96vw, 620px" />
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
              <InfoRow icon={<MapPin className="h-5 w-5" />} title="آدرس نمایشگاه">
                <p className="text-[13px] leading-7 text-[var(--tk-text)]">{info.address}</p>
                <p className="text-[11px] text-[var(--tk-text-muted)]">{info.addressNote}</p>
              </InfoRow>

              <InfoRow icon={<Clock3 className="h-5 w-5" />} title="ساعات کاری">
                <ul className="mt-0.5 flex flex-col gap-1">
                  {info.hours.map((h) => (
                    <li key={h.label} className="flex flex-wrap justify-between gap-x-3 text-[13px] leading-6">
                      <span className="font-bold">{h.label}</span>
                      <span className="text-[var(--tk-text-muted)]">{h.value}</span>
                    </li>
                  ))}
                </ul>
              </InfoRow>

              <InfoRow icon={<Phone className="h-5 w-5" />} title="تماس با ما">
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  <a href={`tel:${info.phoneTel}`} className="text-[15px] font-black text-[var(--tk-accent-text)] [direction:ltr] hover:underline">
                    {info.phoneDisplay}
                  </a>
                  <a href={`tel:${info.mobileTel}`} className="inline-flex items-center gap-1 text-[15px] font-black text-[var(--tk-accent-text)] hover:underline">
                    <Smartphone className="h-4 w-4" />
                    <span className="[direction:ltr]">{info.mobileDisplay}</span>
                  </a>
                </div>
              </InfoRow>

              <div className="mt-auto grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href={info.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--tk-primary)] text-sm font-extrabold text-[var(--tk-on-primary)] transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Navigation className="h-4 w-4" />
                  مسیریابی
                </a>
                <a
                  href={`tel:${info.phoneTel}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-[var(--tk-border)] text-sm font-extrabold transition-colors hover:border-[var(--tk-gold)]"
                >
                  <Phone className="h-4 w-4" />
                  تماس فوری
                </a>
              </div>
            </div>
          </div>

          {/* Instagram follow banner */}
          <a
            href={info.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[28px] p-6 text-[#F5EFE6] shadow-[0_18px_40px_-26px_var(--tk-shadow)] sm:p-8"
            style={{
              background:
                "radial-gradient(120% 80% at 100% 0%, #9C2B47 0%, transparent 55%), radial-gradient(90% 70% at 0% 100%, #C99A4B 0%, transparent 60%), linear-gradient(160deg, #5A1424 0%, #2A0E15 100%)",
            }}
          >
            <PersianPattern color="rgba(245,239,230,0.08)" size={50} className="-z-10" />
            <span className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20 backdrop-blur-md transition-transform duration-500 group-hover:rotate-6 sm:h-20 sm:w-20">
              <FaInstagram className="h-8 w-8 sm:h-10 sm:w-10" />
            </span>
            <span dir="ltr" className="text-right font-sans text-xs font-semibold text-[#E9CB8C]">
              {info.instagramHandle}
            </span>
            <h3 className="mt-2 text-2xl font-black leading-10 sm:text-[28px]">{info.instagramBannerTitle}</h3>
            <p className="mt-2 max-w-sm text-[13px] leading-7 text-[#F5EFE6]/75">{info.instagramBannerSubtext}</p>
            <span className="mt-5 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#F5EFE6] px-5 text-xs font-black text-[#3D0B17] transition-all group-hover:-translate-y-0.5">
              <FaInstagram className="h-4 w-4" />
              {info.instagramCtaLabel}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3.5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--tk-gold-soft)] text-[var(--tk-accent-text)]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-[var(--tk-text-muted)]">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}
