import React from "react";
import { BadgePercent, ShieldCheck, Sofa, Truck, type LucideIcon } from "lucide-react";

import { OrnamentDivider, PersianPattern } from "@/components/demo/rug-and-carpet/persian-ornament";
import { RUG_VALUE_PROPS, RUG_WHY_SUBTITLE, RUG_WHY_TITLE, type RugValueProp } from "@/lib/rug-and-carpet";

const ICONS: Record<RugValueProp["icon"], LucideIcon> = {
  price: BadgePercent,
  quality: ShieldCheck,
  design: Sofa,
  delivery: Truck,
};

export function WhyChooseUs() {
  return (
    <section aria-labelledby="tk-why-title" className="px-3 pt-12 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        {/* Burgundy header band */}
        <div
          className="relative isolate overflow-hidden rounded-[28px] px-5 pb-20 pt-10 text-center text-[#F5EFE6] sm:rounded-[36px] sm:pb-24 sm:pt-12"
          style={{ background: "linear-gradient(160deg, var(--tk-primary) 0%, var(--tk-primary-deep) 100%)" }}
        >
          <PersianPattern color="rgba(217,176,97,0.12)" size={52} className="-z-10" />
          <OrnamentDivider className="justify-center text-[#D9B061]" />
          <h2 id="tk-why-title" className="mt-3 text-2xl font-black sm:text-3xl lg:text-4xl">
            {RUG_WHY_TITLE}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[13px] leading-7 text-[#F5EFE6]/75 sm:text-sm">
            {RUG_WHY_SUBTITLE}
          </p>
        </div>

        {/* Overlapping elevated value cards */}
        <ul className="relative z-10 -mt-12 grid grid-cols-2 gap-2.5 px-2 sm:-mt-14 sm:gap-4 sm:px-6 lg:grid-cols-4">
          {RUG_VALUE_PROPS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li
                key={item.id}
                className="group flex flex-col items-center rounded-3xl border border-[var(--tk-border)] bg-[var(--tk-surface)] p-4 text-center shadow-[0_16px_36px_-20px_var(--tk-shadow)] transition-transform duration-300 hover:-translate-y-1 sm:p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--tk-gold-soft)] text-[var(--tk-accent-text)] ring-1 ring-[var(--tk-border)] transition-colors group-hover:bg-[var(--tk-primary)] group-hover:text-[#F5EFE6] sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-3 text-[13px] font-black leading-6 text-[var(--tk-text)] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-5 text-[var(--tk-text-muted)] sm:text-[13px] sm:leading-6">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
