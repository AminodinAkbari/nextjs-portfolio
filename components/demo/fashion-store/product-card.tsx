"use client";

import React, { useState } from "react";
import { Check, Eye, Plus, ShoppingBag } from "lucide-react";
import {
  FashionProduct,
  formatToman,
  toPersianDigits,
} from "@/lib/fashion-store";

interface ProductCardProps {
  product: FashionProduct;
  onQuickView: (product: FashionProduct) => void;
  onAddToCart: (
    product: FashionProduct,
    selectedSize: string,
    selectedColor: { name: string; hex: string }
  ) => void;
}

export function ProductCard({
  product,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<{
    name: string;
    hex: string;
  }>(product.colors[0]);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize, selectedColor);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-white border border-[#E5E5E5] rounded-xl overflow-hidden hover:border-[#111111] hover:shadow-xl transition-all duration-300"
    >
      {/* Image Container with Hover Switch */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3F3F3]">
        {/* Main Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={isHovered ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
        />

        {/* Floating Tag Badge */}
        {product.tag && (
          <div className="absolute top-3 right-3 z-10">
            <span className="bg-[#111111]/90 backdrop-blur-xs text-[#FAFAFA] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs">
              {product.tag}
            </span>
          </div>
        )}

        {/* Discount Badge if old price exists */}
        {product.oldPrice && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-rose-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
              تخفیف ویژه
            </span>
          </div>
        )}

        {/* Quick View Floating Trigger Button */}
        <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onQuickView(product)}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white/95 backdrop-blur-md text-[#111111] hover:bg-[#111111] hover:text-white rounded-lg text-xs font-semibold shadow-md transition-all active:scale-98"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>مشاهده سریع مشخصات</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 text-right">
        {/* Titles & Category */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#777777]">
            <span>{product.categoryLabel}</span>
            <span className="font-mono uppercase text-[10px] text-[#999999] tracking-wider">
              {product.englishName.slice(0, 24)}...
            </span>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="text-sm sm:text-base font-bold text-[#111111] hover:text-[#555555] cursor-pointer transition-colors line-clamp-1"
          >
            {product.name}
          </h3>
        </div>

        {/* Color Swatches */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] text-[#777777]">
            رنگ: {selectedColor.name}
          </span>
          <div className="flex items-center gap-1.5">
            {product.colors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(color);
                  }}
                  title={color.name}
                  style={{ backgroundColor: color.hex }}
                  className={`w-4 h-4 rounded-full border transition-all ${
                    isSelected
                      ? "ring-2 ring-offset-1 ring-[#111111] border-white scale-110"
                      : "border-black/20 opacity-70 hover:opacity-100"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Size Pills */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#777777]">
            <span>انتخاب سایز:</span>
            <span className="font-semibold text-[#111111]">{selectedSize}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                  className={`px-2 py-1 text-[11px] font-medium rounded border transition-all ${
                    isSelected
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-[#FAFAFA] text-[#444444] border-[#E0E0E0] hover:border-[#111111]"
                  }`}
                >
                  {toPersianDigits(size)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-2 border-t border-[#F0F0F0] flex items-center justify-between gap-2">
          {/* Prices */}
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-extrabold text-[#111111]">
              {formatToman(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-[11px] text-[#999999] line-through -mt-0.5">
                {formatToman(product.oldPrice)}
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={handleAdd}
            disabled={justAdded}
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all shadow-xs ${
              justAdded
                ? "bg-emerald-700 text-white"
                : "bg-[#111111] text-white hover:bg-[#2A2A2A] active:scale-95"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>افزوده شد</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>خرید</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
