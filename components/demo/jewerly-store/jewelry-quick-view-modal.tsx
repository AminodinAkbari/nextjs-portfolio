"use client";

import React, { useEffect, useState } from "react";
import { Award, Check, Gift, ShieldCheck, ShoppingBag, X } from "lucide-react";
import {
  JewelryProduct,
  formatToman,
  toPersianDigits,
} from "@/lib/jewerly-store";

interface JewelryQuickViewModalProps {
  product: JewelryProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: JewelryProduct, selectedSize: string) => void;
}

export function JewelryQuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: JewelryQuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const isGold = product.metal === "gold";

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="jewelry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#121216] border border-[rgba(212,175,55,0.35)] rounded-sm shadow-2xl jewerly-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره جزئیات"
          className="absolute top-4 left-4 z-20 h-10 w-10 flex items-center justify-center rounded-sm bg-[#0A0A0C]/90 border border-[#24242C] text-[#C8CDD4] hover:text-[#F5F3EE] hover:border-[#D4AF37] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Right (in RTL): Macro Image Showcase */}
          <div className="md:col-span-6 bg-[#0A0A0C] relative flex items-center justify-center p-6 border-b md:border-b-0 md:border-l border-[#1A1A20]">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${
                isGold ? "jewelry-spotlight" : "jewelry-silver-spotlight"
              }`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="relative z-10 w-full max-w-sm aspect-square object-cover rounded-sm border border-[#1A1A20]"
            />
          </div>

          {/* Left (in RTL): Contiguous Specifications & Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 text-right">
            <div className="space-y-5">
              {/* Purity & Category */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={
                    isGold ? "text-[#E6C767] font-semibold" : "text-[#C8CDD4] font-semibold"
                  }
                >
                  {product.purityLabel}
                </span>
                <span aria-hidden="true" className="text-[#5E5A52]">
                  ·
                </span>
                <span className="text-[#A6A29A] tabular-nums">
                  وزن خالص: {product.weightGrams}
                </span>
                <span aria-hidden="true" className="text-[#5E5A52]">
                  ·
                </span>
                <span className="text-[#A6A29A]">{product.categoryLabel}</span>
              </div>

              {/* Title & Price */}
              <div className="space-y-2">
                <h2
                  id="jewelry-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-[#F5F3EE]"
                >
                  {product.name}
                </h2>
                <p className="text-xs tracking-wider text-[#8E8B82] uppercase">
                  {product.englishSubtitle}
                </p>
                <div className="pt-1 text-xl font-extrabold text-[#E6C767] tabular-nums">
                  {formatToman(product.price)}
                </div>
              </div>

              {/* Hallmark Certificate Badge */}
              <div className="p-3.5 bg-[#0A0A0C] border border-[rgba(212,175,55,0.28)] rounded-sm flex items-start gap-3">
                <Award className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="font-semibold text-[#F5F3EE]">
                    فاکتور رسمی و کد استاندارد اتحادیه طلا و جواهر
                  </div>
                  <div className="text-[#A6A29A] tabular-nums">
                    شناسه اصالت کارگاه: {product.hallmarkCode} · {product.stoneSpec}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#C8CDD4] leading-relaxed">
                {product.description}
              </p>

              {/* Size or Chain Length Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#F5F3EE] font-semibold">
                    انتخاب {product.sizeLabel}
                  </span>
                  <span className="text-[#E6C767] tabular-nums">
                    {toPersianDigits(selectedSize)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-sm border transition-colors tabular-nums ${
                          isSelected
                            ? "bg-[#D4AF37] text-[#0A0A0C] border-[#D4AF37]"
                            : "bg-[#0A0A0C] text-[#C8CDD4] border-[#24242C] hover:border-[rgba(212,175,55,0.5)] hover:text-[#F5F3EE]"
                        }`}
                      >
                        {toPersianDigits(size)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Craftsmanship Details */}
              <ul className="space-y-1.5 text-xs text-[#A6A29A] pt-1">
                {product.craftsmanshipNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              {/* Velvet Gift Box Packaging Note */}
              <div className="flex items-start gap-2.5 pt-3 border-t border-[#1A1A20] text-xs text-[#B7B3AA]">
                <Gift className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{product.packagingNote}</span>
              </div>
            </div>

            {/* Primary Add-to-Bag CTA */}
            <button
              type="button"
              onClick={handleConfirmAdd}
              className="w-full h-12 flex items-center justify-center gap-2 rounded-sm text-sm font-bold bg-[#D4AF37] hover:bg-[#E6C767] text-[#0A0A0C] transition-colors"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>به سبد خرید افزوده شد</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>افزودن به سبد خرید</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
