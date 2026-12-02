"use client";

import React, { useState } from "react";
import { ArrowLeft, Check, Instagram, Mail, Phone, Send } from "lucide-react";
import { toPersianDigits } from "@/lib/fashion-store";

export function FashionFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3500);
    }
  };

  return (
    <footer className="bg-[#111111] text-[#E0E0E0] pt-14 pb-10 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right space-y-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-2xl font-black tracking-widest text-white uppercase font-sans">
                NOIR STUDIO
              </span>
              <p className="text-xs text-[#888888] font-light mt-0.5">
                نوآر استودیو | آتلیه مد مینیمال و کالکشن معاصر
              </p>
            </div>

            <p className="text-xs text-[#A0A0A0] leading-relaxed max-w-sm">
              طراحی، تولید و عرضه محدود پوشاک با خلوص الیاف طبیعی و بدون تاریخ انقضا. تمام محصولات در کارگاه‌های اختصاصی با استانداردهای سخت‌گیرانه صنایع لوکس تولید می‌شوند.
            </p>

            <div className="flex items-center gap-4 pt-2 text-[#CCCCCC]">
              <span className="text-xs text-[#888888]">همراهی در شبکه‌های اجتماعی:</span>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="اینستاگرام نوآر استودیو"
                className="p-2 rounded-full bg-[#1E1E1E] hover:bg-white hover:text-black transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#telegram"
                onClick={(e) => e.preventDefault()}
                aria-label="کانال تلگرام نوآر استودیو"
                className="p-2 rounded-full bg-[#1E1E1E] hover:bg-white hover:text-black transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider">
              راهنمای مشتریان
            </h4>
            <ul className="space-y-2 text-xs text-[#999999]">
              <li>
                <a
                  href="#size-guide"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-white transition-colors"
                >
                  راهنمای جامع تعیین سایز
                </a>
              </li>
              <li>
                <a
                  href="#shipping"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-white transition-colors"
                >
                  شرایط ارسال اکسپرس و بسته‌بندی کادویی
                </a>
              </li>
              <li>
                <a
                  href="#returns"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-white transition-colors"
                >
                  ضوابط تعویض و عودت ۷ روزه
                </a>
              </li>
              <li>
                <a
                  href="#materials"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-white transition-colors"
                >
                  شناسنامه الیاف پشم و کتان طبیعی
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / VIP Club (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider">
              عضویت در حلقه وی‌آی‌پی نوآر
            </h4>
            <p className="text-xs text-[#999999] leading-relaxed">
              با عضویت در خبرنامه ویژه، نخستین فردی باشید که از لانچ کالکشن‌های لیمیتد و تخفیف‌های محرمانه باخبر می‌شوید.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center rounded-lg overflow-hidden bg-[#1E1E1E] border border-[#2E2E2E] focus-within:border-white transition-colors">
                <input
                  type="email"
                  required
                  placeholder="ایمیل خود را وارد نمایید..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  dir="ltr"
                  className="w-full bg-transparent px-3 py-2.5 text-xs text-white placeholder:text-[#666666] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-white text-[#111111] hover:bg-[#E5E5E5] text-xs font-bold shrink-0 transition-colors"
                >
                  {subscribed ? <Check className="w-4 h-4 text-emerald-700" /> : "عضویت"}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 font-medium">
                  ایمیل شما با موفقیت در فهرست VIP ثبت گردید.
                </p>
              )}
            </form>

            <div className="pt-2 text-[11px] text-[#777777] space-y-1">
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#999999]" />
                <span>پشتیبانی سفارشات: {toPersianDigits("021-88990011")}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#999999]" />
                <span className="font-mono">atelier@noirstudio.demo</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#777777] gap-3">
          <p>
            © {toPersianDigits("1405")} نوآر استودیو (NOIR STUDIO) — تمامی حقوق مادی و معنوی محفوظ است.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[#AAAAAA]">
              پروژه آزمایشی نمایشی فروشگاه لوکس (Standalone Portfolio Showcase)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
