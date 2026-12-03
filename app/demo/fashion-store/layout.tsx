import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "نوآر استودیو | NOIR STUDIO — کالکشن مینیمال پوشاک و اکسسوری",
  },
  description:
    "آتلیه و بوتیک معاصر پوشاک مینیمال، کیف و کفش چرم طبیعی و اکسسوری‌های دست‌چین با کیفیت استثنایی و ارسال فوری به سراسر ایران.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function FashionStoreDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      dir="rtl"
      lang="fa"
      className="fashion-store-root"
    >
      {children}
    </div>
  );
}
