import type { Metadata } from "next";
import localFont from "next/font/local";
import "./jewerly-store.css";

const vazirmatn = localFont({
  src: "../../../public/demo/fashion-store/fonts/Vazirmatn-Variable.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    absolute: "گالری زرین‌تاج | ZARRINTAJ FINE JEWELRY — جواهرات فاخر طلا و نقره",
  },
  description:
    "گالری جواهرات فاخر زرین‌تاج؛ کلکسیون اختصاصی انگشتر و گردنبند طلای ۱۸ عیار و نقره استرلینگ ۹۲۵ با فاکتور رسمی اتحادیه و ارسال بیمه‌شده.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function JewelryStoreDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      dir="rtl"
      lang="fa"
      className={`jewerly-store-root ${vazirmatn.variable}`}
    >
      {children}
    </div>
  );
}
