"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Info,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import {
  FashionProduct,
  formatToman,
  toPersianDigits,
} from "@/lib/fashion-store";

interface QuickViewModalProps {
  product: FashionProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (
    product: FashionProduct,
    selectedSize: string,
    selectedColor: { name: string; hex: string },
    quantity: number
  ) => void;
}

export function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<{
    name: string;
    hex: string;
  }>({ name: "", hex: "" });
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<string>("");
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setActiveImage(product.image);
      setQuantity(1);
      setAddedSuccess(false);
      setShowSizeGuide(false);
    }
  }, [product]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm transition-all animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative z-10 w-full max-w-4xl bg-white border border-[#E5E5E5] rounded-2xl shadow-2xl overflow-hidden my-8 text-right fashion-custom-scrollbar max-h-[92vh] flex flex-col md:flex-row">
        {/* Close Button Top-Left in RTL */}
        <button
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-4 left-4 z-20 p-2 rounded-full bg-white/90 text-[#333333] hover:text-[#111111] hover:bg-neutral-100 transition-colors shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Visual Column (Left in RTL, Right in LTR) */}
        <div className="w-full md:w-1/2 p-4 sm:p-6 bg-[#F8F8F8] flex flex-col justify-between space-y-4">
          <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-white shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.tag && (
              <span className="absolute top-3 right-3 bg-[#111111] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                {product.tag}
              </span>
            )}
          </div>

          {/* Thumbnail Gallery Switcher */}
          <div className="flex items-center gap-3">
            {[product.image, product.secondaryImage].map((imgSrc, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(imgSrc)}
                className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  activeImage === imgSrc
                    ? "border-[#111111] scale-102"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgSrc}
                  alt={`زاویه ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details & Selection Column */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-5">
          {/* Header info */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#777777]">
              <span>دسته: {product.categoryLabel}</span>
              <span className="font-mono text-[#999999]">
                کد محصول: {product.id.toUpperCase()}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#111111]">
              {product.name}
            </h2>
            <p className="font-mono text-xs text-[#888888] tracking-wider uppercase">
              {product.englishName}
            </p>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-2xl font-extrabold text-[#111111]">
                {formatToman(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-sm text-[#999999] line-through">
                  {formatToman(product.oldPrice)}
                </span>
              )}
            </div>

            {/* Stock status indicator */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>
                تعداد محدود در انبار — تنها {toPersianDigits(product.stockCount)} عدد موجود است.
              </span>
            </div>
          </div>

          {/* Description & Materials */}
          <div className="space-y-3 py-2 border-y border-[#EEEEEE] text-xs sm:text-sm text-[#555555]">
            <p className="leading-relaxed">{product.description}</p>
            <div className="p-3 bg-[#F9F9F9] rounded-lg border border-[#EBEBEB]">
              <span className="font-bold text-[#111111] block mb-1">
                جنس و خلوص الیاف:
              </span>
              <span>{product.material}</span>
            </div>

            {/* Bullet Details */}
            <ul className="space-y-1.5 pt-1 text-xs text-[#666666]">
              {product.details.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Color Selector */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#111111] block">
              انتخاب رنگ: <span className="font-normal text-[#666666]">{selectedColor.name}</span>
            </span>
            <div className="flex items-center gap-2">
              {product.colors.map((c) => {
                const isSelected = selectedColor.name === c.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-all ${
                      isSelected
                        ? "border-[#111111] bg-[#111111] text-white shadow-xs"
                        : "border-[#E0E0E0] bg-white text-[#333333] hover:border-[#999999]"
                    }`}
                  >
                    <span
                      style={{ backgroundColor: c.hex }}
                      className="w-3 h-3 rounded-full border border-black/10 inline-block"
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide Popover Trigger */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#111111]">
                انتخاب سایز: <span className="font-normal text-[#666666]">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="inline-flex items-center gap-1 text-[#666666] hover:text-[#111111] underline underline-offset-2"
              >
                <Info className="w-3.5 h-3.5" />
                <span>راهنمای سایز</span>
              </button>
            </div>

            {/* Quick Size Guide Collapsible Box */}
            {showSizeGuide && (
              <div className="p-3 rounded-lg bg-[#F5F5F5] border border-[#E0E0E0] text-[11px] text-[#555555] space-y-1 animate-in fade-in">
                <p className="font-semibold text-[#111111]">
                  توصیه اندازه نوآر استودیو:
                </p>
                <p>
                  این محصول با الگوی استاندارد طراحی شده است. چنانچه به استایل اورسایز علاقه‌مندید، سایز همیشگی خود را انتخاب کنید.
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const isSelected = selectedSize === s;
                return (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`min-w-[42px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      isSelected
                        ? "bg-[#111111] text-white border-[#111111] shadow-xs"
                        : "bg-[#FAFAFA] text-[#333333] border-[#E0E0E0] hover:border-[#111111]"
                    }`}
                  >
                    {toPersianDigits(s)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector + Add to Cart Button */}
          <div className="pt-3 space-y-3">
            <div className="flex items-center gap-3">
              {/* Quantity Counter */}
              <div className="flex items-center border border-[#D5D5D5] rounded-xl bg-[#FAFAFA] px-2 py-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 text-[#555555] hover:text-[#111111] rounded"
                  aria-label="کاهش تعداد"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold text-[#111111]">
                  {toPersianDigits(quantity)}
                </span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stockCount, quantity + 1))
                  }
                  className="p-1.5 text-[#555555] hover:text-[#111111] rounded"
                  aria-label="افزایش تعداد"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                onClick={handleAddToCart}
                disabled={addedSuccess}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-sm font-bold shadow-md transition-all active:scale-98 ${
                  addedSuccess
                    ? "bg-emerald-700 text-white"
                    : "bg-[#111111] text-white hover:bg-[#2A2A2A]"
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>به سبد افزوده شد</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      افزودن به سبد خرید — {formatToman(product.price * quantity)}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Trust Icons strip in modal */}
            <div className="flex items-center justify-between text-[11px] text-[#777777] pt-2">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-emerald-600" />
                <span>ارسال اکسپرس سریع</span>
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>۷ روز ضمانت بازگشت</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
