"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  CartItem,
  FREE_SHIPPING_THRESHOLD,
  formatToman,
  toPersianDigits,
} from "@/lib/fashion-store";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<
    "cart" | "checkout" | "confirmed"
  >("cart");
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Form states
  const [customerName, setCustomerName] = useState<string>("سارا راد");
  const [customerPhone, setCustomerPhone] = useState<string>("۰۹۱۲۳۴۵۶۷۸۹");
  const [customerAddress, setCustomerAddress] = useState<string>(
    "تهران، بلوار میرداماد، میدان مادر، کوچه بهار، پلاک ۱۲، واحد ۴"
  );
  const [paymentMethod, setPaymentMethod] = useState<"gateway" | "card">(
    "gateway"
  );
  const [orderTrackingCode, setOrderTrackingCode] = useState<string>("#NS-4082");

  // Reset checkout step when drawer opens
  useEffect(() => {
    if (isOpen) {
      if (checkoutStep === "confirmed") {
        setCheckoutStep("cart");
      }
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = items.length === 0 ? 0 : isFreeShipping ? 0 : 45000;
  const finalTotal = subtotal + shippingFee;

  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleSimulateCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const tracking = `#NS-${randomSuffix}`;
    setOrderTrackingCode(tracking);
    setCheckoutStep("confirmed");
  };

  const copyTracking = () => {
    navigator.clipboard?.writeText(orderTrackingCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Drawer Panel */}
      <div className="fixed inset-y-0 left-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col text-right fashion-custom-scrollbar border-r border-[#E0E0E0]">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 border-b border-[#EAEAEA] flex items-center justify-between bg-[#FAFAFA]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#111111]" />
              <h2 className="text-base font-bold text-[#111111]">
                {checkoutStep === "cart"
                  ? "سبد خرید شما"
                  : checkoutStep === "checkout"
                  ? "تکمیل و ثبت نهایی سفارش"
                  : "سفارش شما با موفقیت ثبت شد"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {checkoutStep === "checkout" && (
                <button
                  onClick={() => setCheckoutStep("cart")}
                  className="p-1.5 text-xs text-[#555555] hover:text-[#111111] flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                  <span>بازگشت</span>
                </button>
              )}
              <button
                onClick={onClose}
                aria-label="بستن"
                className="p-1.5 rounded-full hover:bg-neutral-200 text-[#555555] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content based on Step */}
          {checkoutStep === "cart" && (
            <>
              {/* Free Shipping Progress Strip */}
              <div className="p-4 bg-[#F5F5F5] border-b border-[#E8E8E8] space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-[#222222]">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#111111]" />
                    {isFreeShipping ? (
                      <span className="text-emerald-700 font-bold">
                        تبریک! سفارش شما مشمول ارسال رایگان شد
                      </span>
                    ) : (
                      <span>
                        تنها {formatToman(remainingForFreeShipping)} تا ارسال رایگان
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[11px] text-[#666666]">
                    {toPersianDigits(freeShippingProgress)}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-[#E0E0E0] h-1.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${freeShippingProgress}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      isFreeShipping ? "bg-emerald-600" : "bg-[#111111]"
                    }`}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-[#888888]">
                    <div className="w-16 h-16 rounded-full bg-[#F3F3F3] flex items-center justify-center text-[#999999]">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#333333]">
                        سبد خرید شما در حال حاضر خالی است
                      </p>
                      <p className="text-xs text-[#777777]">
                        از کالکشن جدید پاییزه دیدن کنید و اولین محصول خود را انتخاب کنید.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-2 px-5 py-2.5 bg-[#111111] text-white rounded-full text-xs font-semibold hover:bg-[#2A2A2A] transition-colors"
                    >
                      مشاهده کالکشن جدید
                    </button>
                  </div>
                ) : (
                  items.map((item, idx) => (
                    <div
                      key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}-${idx}`}
                      className="flex gap-3 p-3 bg-white border border-[#EBEBEB] rounded-xl hover:border-[#D5D5D5] transition-all"
                    >
                      {/* Thumbnail */}
                      <div className="relative w-20 h-24 rounded-lg overflow-hidden bg-[#F3F3F3] shrink-0 border border-[#EEEEEE]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details & Controls */}
                      <div className="flex-1 flex flex-col justify-between text-right">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs sm:text-sm font-bold text-[#111111] line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(idx)}
                              className="text-[#999999] hover:text-rose-600 p-0.5 transition-colors"
                              aria-label="حذف از سبد"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2 mt-1 text-[11px] text-[#666666]">
                            <span>سایز: {toPersianDigits(item.selectedSize)}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <span
                                style={{ backgroundColor: item.selectedColor.hex }}
                                className="w-2.5 h-2.5 rounded-full border border-black/20"
                              />
                              {item.selectedColor.name}
                            </span>
                          </div>
                        </div>

                        {/* Price & Quantity Bar */}
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-xs sm:text-sm font-extrabold text-[#111111]">
                            {formatToman(item.product.price * item.quantity)}
                          </span>

                          <div className="flex items-center border border-[#DDDDDD] rounded-lg bg-[#FAFAFA] px-1.5 py-0.5">
                            <button
                              onClick={() =>
                                onUpdateQuantity(idx, item.quantity - 1)
                              }
                              className="p-1 text-[#666666] hover:text-[#111111]"
                              aria-label="کم کردن"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-[#111111]">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(
                                  idx,
                                  Math.min(
                                    item.product.stockCount,
                                    item.quantity + 1
                                  )
                                )
                              }
                              className="p-1 text-[#666666] hover:text-[#111111]"
                              aria-label="زیاد کردن"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Order Summary Footer */}
              {items.length > 0 && (
                <div className="p-4 sm:p-5 border-t border-[#EAEAEA] bg-[#FAFAFA] space-y-3">
                  <div className="space-y-1.5 text-xs text-[#555555]">
                    <div className="flex justify-between">
                      <span>مجموع اقلام:</span>
                      <span className="font-semibold text-[#111111]">
                        {formatToman(subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>هزینه بسته‌بندی و ارسال:</span>
                      <span className="font-semibold">
                        {isFreeShipping ? (
                          <span className="text-emerald-700 font-bold">
                            رایگان (طرح ویژه)
                          </span>
                        ) : (
                          formatToman(shippingFee)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base font-extrabold text-[#111111] pt-2 border-t border-[#E0E0E0]">
                      <span>مبلغ قابل پرداخت:</span>
                      <span>{formatToman(finalTotal)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setCheckoutStep("checkout")}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#111111] text-white hover:bg-[#252525] rounded-xl text-sm font-bold shadow-md transition-all active:scale-98"
                  >
                    <span>تکمیل سفارش آنلاین</span>
                    <CreditCard className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-center text-[#888888] flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>تضمین امنیت پرداخت و اصالت محصولات نوآر استودیو</span>
                  </p>
                </div>
              )}
            </>
          )}

          {/* Checkout Details Step */}
          {checkoutStep === "checkout" && (
            <form
              onSubmit={handleSimulateCheckout}
              className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="bg-[#F8F8F8] p-3 rounded-lg border border-[#EAEAEA] text-xs text-[#555555]">
                  <p className="font-bold text-[#111111] mb-1">
                    پیش‌نمایش پرداخت امن (شبیه‌ساز فروشگاهی)
                  </p>
                  <p>
                    این یک نسخه آزمایشی زنده است. با کلیک بر روی دکمه ثبت، کد رهگیری سفارش بلافاصله صادر می‌شود.
                  </p>
                </div>

                {/* Customer Info Inputs */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      نام و نام خانوادگی تحویل‌گیرنده
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5D5D5] bg-white text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      شماره تماس همراه (جهت پیامک رهگیری)
                    </label>
                    <input
                      type="text"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5D5D5] bg-white text-xs text-[#111111] font-mono focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1">
                      آدرس کامل پستی جهت تحویل اکسپرس
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#D5D5D5] bg-white text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                {/* Payment Method Radio */}
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-semibold text-[#111111]">
                    روش پرداخت
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("gateway")}
                      className={`p-3 rounded-lg border text-right transition-all ${
                        paymentMethod === "gateway"
                          ? "border-[#111111] bg-[#111111] text-white font-bold"
                          : "border-[#E0E0E0] bg-white text-[#444444]"
                      }`}
                    >
                      <span>درگاه شاپرک</span>
                      <span className="block text-[10px] opacity-80 mt-0.5">
                        کارت‌های عضو شتاب
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`p-3 rounded-lg border text-right transition-all ${
                        paymentMethod === "card"
                          ? "border-[#111111] bg-[#111111] text-white font-bold"
                          : "border-[#E0E0E0] bg-white text-[#444444]"
                      }`}
                    >
                      <span>کارت به کارت</span>
                      <span className="block text-[10px] opacity-80 mt-0.5">
                        واریز مستقیم و پیامک
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="space-y-3 pt-4 border-t border-[#EAEAEA]">
                <div className="flex justify-between items-center text-sm font-bold text-[#111111]">
                  <span>مجموع قابل پرداخت:</span>
                  <span>{formatToman(finalTotal)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 bg-[#111111] text-white hover:bg-[#252525] rounded-xl text-sm font-bold shadow-md transition-all active:scale-98"
                >
                  تأیید نهایی و پرداخت آزمایشی
                </button>
              </div>
            </form>
          )}

          {/* Confirmed Order State */}
          {checkoutStep === "confirmed" && (
            <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-between text-center space-y-6">
              <div className="space-y-4 pt-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                    سفارش با موفقیت ثبت شد
                  </span>
                  <h3 className="text-xl font-extrabold text-[#111111]">
                    از خرید شما از نوآر استودیو سپاسگزاریم
                  </h3>
                  <p className="text-xs text-[#666666] max-w-xs mx-auto pt-1 leading-relaxed">
                    پیامک تأییدیه و وضعیت پردازش به شماره{" "}
                    <span className="font-mono font-semibold text-[#111111]">
                      {customerPhone}
                    </span>{" "}
                    ارسال شد.
                  </p>
                </div>

                {/* Tracking Code Box */}
                <div className="p-4 bg-[#F8F8F8] border border-[#E5E5E5] rounded-xl text-right space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#777777]">کد رهگیری اختصاصی:</span>
                    <button
                      onClick={copyTracking}
                      className="inline-flex items-center gap-1 text-[11px] text-[#111111] font-semibold hover:underline"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>کپی کد</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-lg font-black text-[#111111] tracking-wider text-center py-1 bg-white border border-[#EAEAEA] rounded-md">
                    {orderTrackingCode}
                  </div>
                </div>

                {/* Shipping info */}
                <div className="text-right text-xs text-[#555555] space-y-2 p-3 bg-white border border-[#EAEAEA] rounded-lg">
                  <div className="flex justify-between">
                    <span>تحویل‌گیرنده:</span>
                    <span className="font-semibold text-[#111111]">{customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>زمان تقریبی تحویل:</span>
                    <span className="font-semibold text-emerald-700">
                      ۲ الی ۳ روز کاری آینده
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>مبلغ پرداخت شده:</span>
                    <span className="font-bold text-[#111111]">
                      {formatToman(finalTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="w-full space-y-2 pt-4">
                <button
                  onClick={() => {
                    onClearCart();
                    onClose();
                  }}
                  className="w-full py-3 px-4 bg-[#111111] text-white hover:bg-[#252525] rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  ثبت سفارش جدید و بازگشت به فروشگاه
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
