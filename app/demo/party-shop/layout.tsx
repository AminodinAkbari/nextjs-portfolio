import type { Metadata } from "next";
import { Lalezar, Vazirmatn } from "next/font/google";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const lalezar = Lalezar({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-lalezar",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "تمکده رویایی ملایر | بوتیک تم تولد و بادکنک‌آرایی پاستلی",
  },
  description:
    "بوتیک تخصصی تم‌های تولد دخترونه، بادکنک‌آرایی پاستلی، شمع‌های صدفی و پکیج‌های تولد اختصاصی با ارسال فوری در سطح شهر ملایر.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function PartyShopDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      dir="rtl"
      lang="fa"
      className={`party-shop-root ${vazirmatn.variable} ${lalezar.variable}`}
    >
      {children}
    </div>
  );
}
