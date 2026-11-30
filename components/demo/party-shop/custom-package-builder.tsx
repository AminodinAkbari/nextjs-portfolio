"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Gift, Palette, ShoppingBag, Sparkles } from "lucide-react";

import {
  CUSTOM_PALETTES,
  GUEST_TIERS,
  buildCustomPackageItem,
  formatToman,
  type CartItem,
} from "@/lib/party-shop";

interface CustomPackageBuilderProps {
  onAddCustomPackage: (item: Omit<CartItem, "quantity">) => void;
}

export function CustomPackageBuilder({
  onAddCustomPackage,
}: CustomPackageBuilderProps) {
  const [selectedPaletteId, setSelectedPaletteId] = useState(
    CUSTOM_PALETTES[0].id
  );
  const [selectedTierId, setSelectedTierId] = useState<
    (typeof GUEST_TIERS)[number]["id"]
  >(GUEST_TIERS[1].id);

  const activePalette =
    CUSTOM_PALETTES.find((p) => p.id === selectedPaletteId) ??
    CUSTOM_PALETTES[0];
  const activeTier =
    GUEST_TIERS.find((t) => t.id === selectedTierId) ?? GUEST_TIERS[1];

  const handleAddBox = () => {
    onAddCustomPackage(buildCustomPackageItem(activePalette, activeTier));
  };

  return (
    <section
      id="custom-package"
      aria-labelledby="custom-package-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div
        className="soap-card overflow-hidden rounded-[32px] p-6 sm:p-8 lg:p-10 transition-all duration-300"
        style={{
          background: `${activePalette.cardGradient} padding-box, linear-gradient(130deg, rgba(255, 174, 212, 0.85), rgba(255, 236, 176, 0.78), rgba(167, 240, 222, 0.82), rgba(196, 176, 255, 0.88)) border-box`,
          boxShadow: `inset 0 2px 4px rgba(255,255,255,0.96), 0 24px 54px -22px ${activePalette.borderGlow}`,
        }}
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6E457A]">
                <Palette className="h-4 w-4" />
                <span>باکس تولد سفارشی · آماده‌سازی اختصاصی در ملایر</span>
              </div>
              <h2
                id="custom-package-heading"
                className="font-lalezar text-3xl leading-tight text-[#3A2244] sm:text-4xl"
                style={{ textWrap: "balance" }}
              >
                پکیج تولد اختصاصی شما با پالت رنگ دلخواه
              </h2>
              <p className="max-w-xl text-sm leading-7 text-[#5E4569] sm:text-[15px]">
                رنگ‌بندی رویایی خودتون رو انتخاب کنید تا بادکنک‌ها، شمع‌ها،
                ظروف پذیرایی و ریسه اسم تولد رو کاملاً ست و هماهنگ داخل یک باکس
                کادویی برای شما آماده کنیم.
              </p>
            </div>

            {/* Interactive Pastel Palette Switcher */}
            <div>
              <p className="mb-3 text-xs font-bold text-[#5E406B]">
                ۱. انتخاب پالت رنگ پاستلی:
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CUSTOM_PALETTES.map((palette) => {
                  const isActive = palette.id === activePalette.id;
                  return (
                    <motion.button
                      key={palette.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedPaletteId(palette.id)}
                      aria-pressed={isActive}
                      className={`relative flex flex-col items-start gap-2 rounded-2xl p-3 text-right transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D66BA4] ${
                        isActive
                          ? "soap-btn-primary ring-2 ring-white"
                          : "soap-btn-glass"
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        {palette.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-4 w-4 rounded-full border border-white shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-[#3B2345] whitespace-nowrap">
                        {palette.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Guest Tier Selector */}
            <div>
              <p className="mb-3 text-xs font-bold text-[#5E406B]">
                ۲. انتخاب ظرفیت مهمان‌ها:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {GUEST_TIERS.map((tier) => {
                  const isSelected = tier.id === activeTier.id;
                  return (
                    <motion.button
                      key={tier.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedTierId(tier.id)}
                      aria-pressed={isSelected}
                      className={`relative h-11 rounded-2xl px-4 text-xs font-bold whitespace-nowrap transition-all sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D66BA4] ${
                        isSelected ? "soap-btn-primary" : "soap-btn-glass"
                      }`}
                    >
                      {tier.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Tinted Glassmorphic Preview Box */}
          <motion.div
            key={`${activePalette.id}-${activeTier.id}`}
            initial={{ opacity: 0.78, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[26px] border border-white/95 bg-white/75 p-5 shadow-[inset_0_2px_4px_rgba(255,255,255,0.98),0_18px_40px_-18px_rgba(165,112,184,0.34)] backdrop-blur-md sm:p-6 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EED9F2]/70 pb-4">
              <div>
                <p
                  className="text-xs font-bold"
                  style={{ color: activePalette.accentColor }}
                >
                  {activePalette.badgeText}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-[#3B2345]">
                  باکس {activePalette.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#6B5077]">
                  {activePalette.tagline}
                </p>
              </div>
              <div
                className="soap-bubble-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                style={{ color: activePalette.accentColor }}
              >
                <Gift className="h-5 w-5" />
              </div>
            </div>

            {/* Swatch Bar */}
            <div className="my-4 flex items-center justify-between gap-2 rounded-2xl bg-white/80 px-3.5 py-2.5 border border-white">
              <span className="text-xs font-medium text-[#6C5278]">
                ترکیب رنگ انتخابی:
              </span>
              <div className="flex items-center gap-1.5">
                {activePalette.swatches.map((hex, idx) => (
                  <span
                    key={idx}
                    className="h-5 w-5 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            {/* Included Items */}
            <ul className="space-y-2.5 text-xs leading-6 text-[#4D3458] sm:text-[13px]">
              {activeTier.contents.map((line, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span
                    className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white shadow-sm"
                    style={{ color: activePalette.accentColor }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-[#EED9F2]/70 pt-4">
              <div>
                <span className="block text-[11px] font-medium text-[#7D6188]">
                  مبلغ {activeTier.label}
                </span>
                <span className="text-lg font-extrabold text-[#3A2244] tabular-nums">
                  {formatToman(activeTier.price)}
                </span>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleAddBox}
                className="soap-btn-primary relative inline-flex h-11 items-center gap-2 rounded-2xl px-4 text-xs font-bold whitespace-nowrap sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D66BA4]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span>افزودن پکیج به سبد</span>
              </motion.button>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#7A5D85]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D470A5]" />
              <span>امکان تغییر متن ریسه و عدد شمع هنگام هماهنگی در واتساپ</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
