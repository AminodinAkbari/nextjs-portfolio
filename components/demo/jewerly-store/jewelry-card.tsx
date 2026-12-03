"use client";

import React, { useState } from "react";
import { Check, Eye, ShoppingBag } from "lucide-react";
import { JewelryProduct, formatToman } from "@/lib/jewerly-store";

interface JewelryCardProps {
  product: JewelryProduct;
  onQuickView: (product: JewelryProduct) => void;
  onAddToCart: (product: JewelryProduct, selectedSize: string) => void;
}

export function JewelryCard({
  product,
  onQuickView,
  onAddToCart,
}: JewelryCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isGold = product.metal === "gold";
  const defaultSize = product.sizes[1] || product.sizes[0];

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, defaultSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-[#121216] border border-[#1A1A20] hover:border-[rgba(212,175,55,0.45)] rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5">
      {/* Studio Macro Image Container */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-square w-full bg-[#0A0A0C] overflow-hidden cursor-pointer"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 ${
            isGold ? "jewelry-spotlight" : "jewelry-silver-spotlight"
          }`}
        />

        {!imgError ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0A0A0C]">
            <span className="text-xs text-[#D4AF37] mb-2">
              {product.purityLabel}
            </span>
            <span className="text-sm font-semibold text-[#F5F3EE]">
              {product.name}
            </span>
          </div>
        )}

        {/* Metal Purity Hallmark Stamp */}
        <div className="absolute top-3 right-3 z-20">
          <span
            className={`inline-block px-2.5 py-1 text-[11px] font-medium rounded-sm backdrop-blur-sm border ${
              isGold
                ? "bg-[#0A0A0C]/85 text-[#E6C767] border-[rgba(212,175,55,0.35)]"
                : "bg-[#0A0A0C]/85 text-[#C8CDD4] border-[rgba(200,205,212,0.3)]"
            }`}
          >
            {product.purityLabel}
          </span>
        </div>
      </div>

      {/* Product Specifications & Actions */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 text-right border-t border-[#1A1A20]">
        <div className="space-y-1.5">
          {/* Unboxed Purity & Weight Metadata */}
          <div className="flex items-center gap-2 text-xs text-[#A6A29A]">
            <span>{product.purityLabel}</span>
            <span aria-hidden="true">•</span>
            <span className="tabular-nums">{product.weightGrams}</span>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="text-base font-bold text-[#F5F3EE] hover:text-[#E6C767] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-[#8E8B82] line-clamp-1">
            {product.stoneSpec}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-[rgba(212,175,55,0.14)]">
          {/* Price Row */}
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-[#8E8B82]">قیمت قطعه</span>
            <span className="text-base font-bold text-[#E6C767] tabular-nums">
              {formatToman(product.price)}
            </span>
          </div>

          {/* Interactive Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="h-10 px-2.5 flex items-center justify-center gap-1.5 text-xs font-medium text-[#C8CDD4] hover:text-[#F5F3EE] bg-[#0A0A0C] border border-[#24242C] hover:border-[rgba(212,175,55,0.45)] rounded-sm transition-colors whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>جزئیات و سایز</span>
            </button>

            <button
              type="button"
              onClick={handleAddClick}
              disabled={justAdded}
              className={`h-10 px-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
                justAdded
                  ? "bg-[#E6C767] text-[#0A0A0C] border border-[#E6C767]"
                  : "bg-[#D4AF37] text-[#0A0A0C] hover:bg-[#E6C767] border border-[#D4AF37]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>افزوده شد</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>افزودن به سبد خرید</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
