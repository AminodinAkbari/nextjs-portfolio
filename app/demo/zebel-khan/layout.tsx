import React from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";

const vazirmatn = localFont({
  src: "../../../assets/fonts/Vazirmatn-Variable.woff2",
  variable: "--font-zebel-vazirmatn",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute:
      "فروشگاه زبل خان ملایر | لوازم تحریر فانتزی، تراول ماگ، کوله‌پشتی و بادکنک‌آرایی",
  },
  description:
    "ویترین دیجیتال فروشگاه زبل خان در ملایر؛ پاتوق لوازم تحریر فانتزی، تراول ماگ و فلاسک پاستلی، کوله‌پشتی، اکشن فیگور، دکوری‌های پینترستی و بادکنک‌آرایی تولد و مراسم.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ZebelKhanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      dir="rtl"
      lang="fa"
      className={`zebel-khan-root ${vazirmatn.className} ${vazirmatn.variable} min-h-screen bg-[#FFFDFB] text-[#2B2752] antialiased selection:bg-[#F384B3] selection:text-white`}
    >
      <style>{`
        html:has(.zebel-khan-root) {
          scroll-behavior: smooth;
        }
        body:has(.zebel-khan-root) {
          background-color: #FFFDFB !important;
          color: #2B2752 !important;
        }
        body:has(.zebel-khan-root) [id*="convot"],
        body:has(.zebel-khan-root) [class*="convot"],
        body:has(.zebel-khan-root) iframe[src*="convot"] {
          display: none !important;
          pointer-events: none !important;
          visibility: hidden !important;
        }
        .zebel-khan-root ol,
        .zebel-khan-root ul,
        .zebel-khan-root menu {
          padding-inline-start: 0;
        }
        .zebel-khan-root .zebel-no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .zebel-khan-root .zebel-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {children}
    </div>
  );
}
