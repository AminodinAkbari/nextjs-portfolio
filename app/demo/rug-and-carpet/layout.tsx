import React from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";

import { RugThemeShell } from "@/components/demo/rug-and-carpet/theme-shell";

const vazirmatn = localFont({
  src: "../../../assets/fonts/Vazirmatn-Variable.woff2",
  variable: "--font-rug-vazirmatn",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "شهر فرش ترکاشوند | ویترین دیجیتال فرش کلاسیک، وینتیج و نئوکلاسیک",
  },
  description:
    "ویترین دیجیتال شهر فرش ترکاشوند؛ فرش‌های کلاسیک، مدرن و وینتیج، نئوکلاسیک و ابریشم‌گونه در شانه‌های ۷۰۰ تا ۱۵۰۰ با تضمین قیمت درب کارخانه و استعلام سریع در واتساپ.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RugAndCarpetLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      dir="rtl"
      lang="fa"
      className={`rug-carpet-root ${vazirmatn.className} ${vazirmatn.variable} min-h-screen antialiased selection:bg-[#C99A4B] selection:text-[#2A0E15]`}
    >
      <style>{`
        html:has(.rug-carpet-root) {
          scroll-behavior: smooth;
        }
        body:has(.rug-carpet-root) {
          background-color: #FAF7F2 !important;
          color: #2A2224 !important;
        }
        body:has(.tk-root[data-theme="dark"]) {
          background-color: #120E0F !important;
          color: #F5EFE6 !important;
        }
        body:has(.rug-carpet-root) [id*="convot"],
        body:has(.rug-carpet-root) [class*="convot"],
        body:has(.rug-carpet-root) iframe[src*="convot"] {
          display: none !important;
          pointer-events: none !important;
          visibility: hidden !important;
        }
        .rug-carpet-root ol,
        .rug-carpet-root ul,
        .rug-carpet-root menu {
          padding-inline-start: 0;
        }
        .rug-carpet-root h1,
        .rug-carpet-root h2,
        .rug-carpet-root h3 {
          font-family: inherit;
        }
        .rug-carpet-root .tk-no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .rug-carpet-root .tk-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <RugThemeShell>{children}</RugThemeShell>
    </div>
  );
}
