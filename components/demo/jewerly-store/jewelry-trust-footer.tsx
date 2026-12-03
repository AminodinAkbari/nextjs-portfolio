"use client";

import React from "react";
import { Award, Gift, ShieldCheck } from "lucide-react";

const GUARANTEES = [
  {
    icon: Award,
    title: "فاکتور رسمی و ضمانت عیار",
    description:
      "تمامی قطعات همراه با فاکتور رسمی ممهور، کد استاندارد اتحادیه طلا و جواهر و تضمین بازخرید مادام‌العمر عرضه می‌شوند.",
  },
  {
    icon: Gift,
    title: "بسته‌بندی مخملی لوکس هدیه",
    description:
      "ارسال در جعبه‌های مخمل ابسیدین اختصاصی با پلمب طلایی زرین‌تاج، کیسه حمل تشریفاتی و دستمال مراقبت فلزات گران‌بها.",
  },
  {
    icon: ShieldCheck,
    title: "ارسال بیمه‌شده به سراسر کشور",
    description:
      "تحویل امن با پیک ویژه تهران و پست بیمه‌شده تا سقف کامل ارزش جواهر برای تمامی شهرهای ایران.",
  },
];

export function JewelryTrustAndFooter() {
  return (
    <>
      {/* 3-Column Maison Guarantees Bar */}
      <section
        aria-label="تضمین‌های گالری زرین‌تاج"
        className="border-t border-[rgba(212,175,55,0.22)] bg-[#0E0E12]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 bg-[#121216] border border-[#1A1A20] rounded-sm space-y-3 text-right"
                >
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-sm sm:text-base font-bold text-[#F5F3EE]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A6A29A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimal Obsidian & Gold Footer */}
      <footer className="border-t border-[rgba(212,175,55,0.22)] bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <div className="space-y-1">
            <div className="text-sm font-bold text-[#F5F3EE]">
              گالری زرین‌تاج | ZARRINTAJ FINE JEWELRY
            </div>
            <p className="text-xs text-[#8E8B82]">
              آتلیه جواهرات فاخر طلای ۱۸ عیار و نقره ۹۲۵ — تهران، خیابان فرشته
            </p>
          </div>

          <div className="text-xs text-[#A6A29A]">
            تمامی حقوق محفوظ است · گالری زرین‌تاج
          </div>
        </div>
      </footer>
    </>
  );
}
