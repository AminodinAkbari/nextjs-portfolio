"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  INSURED_FREE_SHIPPING_THRESHOLD,
  JewelryCartItem,
  formatToman,
  toPersianDigits,
} from "@/lib/jewerly-store";

interface JewelryCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: JewelryCartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export function JewelryCartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: JewelryCartDrawerProps) {
  const [orderCompleted, setOrderCompleted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const qualifiesFreeInsuredCourier = subtotal >= INSURED_FREE_SHIPPING_THRESHOLD;
  const remainingForFreeCourier = Math.max(
    0,
    INSURED_FREE_SHIPPING_THRESHOLD - subtotal
  );

  const handleFinalizeOrder = () => {
    setOrderCompleted(true);
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setOrderCompleted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید گالری زرین‌تاج"
      onClick={handleCloseDrawer}
    >
      <aside
        className="relative w-full max-w-md h-full bg-[#121216] border-r border-[rgba(212,175,55,0.28)] flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[rgba(212,175,55,0.2)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-[#F5F3EE]">
              سبد خرید زرین‌تاج
            </h2>
            <span className="text-xs text-[#A6A29A] tabular-nums">
              ({toPersianDigits(items.reduce((acc, i) => acc + i.quantity, 0))} قطعه)
            </span>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="بستن سبد خرید"
            className="h-9 w-9 flex items-center justify-center rounded-sm border border-[#24242C] text-[#C8CDD4] hover:text-[#F5F3EE] hover:border-[#D4AF37] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 jewerly-scrollbar">
          {orderCompleted ? (
            <div className="py-12 px-4 text-center space-y-5 bg-[#0A0A0C] border border-[rgba(212,175,55,0.35)] rounded-sm">
              <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-[#F5F3EE]">
                  سفارش شما با فاکتور رسمی ثبت شد
                </h3>
                <p className="text-xs text-[#B7B3AA] leading-relaxed">
                  فاکتور رسمی ممهور به مهر اتحادیه طلا و جواهر و ضمانت‌نامه عیار
                  همراه مرسوله بیمه‌شده برای شما آماده ارسال است.
                </p>
              </div>
              <div className="py-3 px-4 bg-[#121216] border border-[#1A1A20] rounded-sm inline-block">
                <span className="text-xs text-[#A6A29A] block mb-1">
                  شماره پیگیری فاکتور رسمی
                </span>
                <span
                  dir="ltr"
                  className="text-base font-bold tracking-widest text-[#E6C767] tabular-nums"
                >
                  #ZT-9041
                </span>
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="px-6 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0C] rounded-sm hover:bg-[#E6C767] transition-colors"
                >
                  بازگشت به گالری
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <ShoppingBag className="w-10 h-10 text-[#5E5A52] mx-auto" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#F5F3EE]">
                  سبد خرید شما خالی است
                </p>
                <p className="text-xs text-[#8E8B82]">
                  قطعات کلکسیون طلا و نقره زرین‌تاج را بررسی و انتخاب نمایید.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Insured Courier Complimentary Badge */}
              <div className="p-3.5 bg-[#0A0A0C] border border-[rgba(212,175,55,0.28)] rounded-sm flex items-start gap-2.5 text-xs">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                {qualifiesFreeInsuredCourier ? (
                  <span className="text-[#E6C767] leading-relaxed">
                    ارسال بیمه‌شده رایگان ویژه سفارش‌های بالای ۱۰ میلیون تومان برای
                    شما فعال است.
                  </span>
                ) : (
                  <span className="text-[#C8CDD4] leading-relaxed">
                    ارسال بیمه‌شده رایگان ویژه سفارش‌های بالای ۱۰ میلیون تومان ·{" "}
                    <span className="text-[#E6C767] tabular-nums">
                      {formatToman(remainingForFreeCourier)}
                    </span>{" "}
                    تا ارسال رایگان
                  </span>
                )}
              </div>

              {/* Cart Items List */}
              <ul className="space-y-4">
                {items.map((item, idx) => (
                  <li
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="p-3.5 bg-[#0A0A0C] border border-[#1A1A20] rounded-sm flex gap-3.5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover rounded-sm border border-[#1A1A20] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between text-right">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#F5F3EE] truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] text-[#A6A29A] mt-0.5 tabular-nums">
                            {item.product.purityLabel} · {item.product.sizeLabel}:{" "}
                            {toPersianDigits(item.selectedSize)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          aria-label={`حذف ${item.product.name}`}
                          className="text-[#8E8B82] hover:text-rose-400 p-1 shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-[#24242C] rounded-sm bg-[#121216]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(idx, item.quantity - 1)
                            }
                            aria-label="کاهش تعداد"
                            className="w-7 h-7 flex items-center justify-center text-[#C8CDD4] hover:text-[#F5F3EE]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-[#F5F3EE] tabular-nums">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(idx, item.quantity + 1)
                            }
                            aria-label="افزایش تعداد"
                            className="w-7 h-7 flex items-center justify-center text-[#C8CDD4] hover:text-[#F5F3EE]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-bold text-[#E6C767] tabular-nums">
                          {formatToman(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {!orderCompleted && items.length > 0 && (
          <div className="p-6 border-t border-[rgba(212,175,55,0.22)] bg-[#0A0A0C] space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#A6A29A]">
                <span>ارسال بیمه‌شده اختصاصی</span>
                <span className="text-[#E6C767]">
                  {qualifiesFreeInsuredCourier
                    ? "رایگان (بیمه‌شده)"
                    : "۴۵۰٬۰۰۰ تومان"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold text-[#F5F3EE] pt-2 border-t border-[#1A1A20]">
                <span>جمع کل قابل پرداخت</span>
                <span className="text-base text-[#E6C767] tabular-nums">
                  {formatToman(
                    subtotal + (qualifiesFreeInsuredCourier ? 0 : 450000)
                  )}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinalizeOrder}
              className="w-full h-12 flex items-center justify-center gap-2 rounded-sm text-sm font-bold bg-[#D4AF37] hover:bg-[#E6C767] text-[#0A0A0C] transition-colors"
            >
              ثبت نهایی سفارش با فاکتور رسمی
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
