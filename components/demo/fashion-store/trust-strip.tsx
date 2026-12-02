import React from "react";
import { CheckCircle2, RotateCcw, ShieldCheck, Truck } from "lucide-react";

export function TrustStrip() {
  const trustFeatures = [
    {
      icon: ShieldCheck,
      title: "ضمانت ۱۰۰٪ اصالت و خلوص الیاف",
      description:
        "استفاده انحصاری از پارچه‌های طبیعی پشمی و کتان وارداتی با بالاترین استاندارد لمس و دوام.",
    },
    {
      icon: Truck,
      title: "ارسال اکسپرس و بسته‌بندی ویژه",
      description:
        "تحویل ۲۴ ساعته در تهران و ارسال سریع پیشتاز به کلیه شهرستان‌ها در جعبه‌های اختصاصی مقاوم.",
    },
    {
      icon: RotateCcw,
      title: "۷ روز ضمانت تعویض سایز رایگان",
      description:
        "چنانچه سایز تن‌خور مدنظرتان نبود، بدون هیچ قید و شرطی در کمتر از ۷ روز تعویض می‌شود.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 text-right">
          {trustFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#FAFAFA] transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#111111] text-white flex items-center justify-center shrink-0 shadow-xs">
                <feat.icon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                  {feat.title}
                </h3>
                <p className="text-xs text-[#666666] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
