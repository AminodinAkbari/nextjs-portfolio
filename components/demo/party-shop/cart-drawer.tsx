"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";

import { ProductVisual } from "@/components/demo/party-shop/soap-film-visuals";
import {
  buildWhatsAppOrderMessage,
  formatToman,
  toPersianDigits,
  type CartItem,
  type CartSummary,
} from "@/lib/party-shop";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  summary: CartSummary;
  onUpdateQuantity: (id: string, nextQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onOrderConfirmed: (orderCode: string) => void;
}

const CONFETTI_PIECES = [
  { color: "#FF9ECA", left: "12%", delay: "0ms", x: "-26px" },
  { color: "#CDB4FF", left: "24%", delay: "90ms", x: "18px" },
  { color: "#FFE38E", left: "36%", delay: "40ms", x: "-14px" },
  { color: "#9CEAD5", left: "48%", delay: "120ms", x: "24px" },
  { color: "#FFAED8", left: "60%", delay: "30ms", x: "-22px" },
  { color: "#B8E4FF", left: "72%", delay: "100ms", x: "20px" },
  { color: "#E4C4FF", left: "84%", delay: "60ms", x: "-18px" },
];

export function CartDrawer({
  open,
  onClose,
  cart,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderConfirmed,
}: CartDrawerProps) {
  const [customerNote, setCustomerNote] = useState("");
  const [submittedOrder, setSubmittedOrder] = useState<{
    code: string;
    previewText: string;
    totalFormatted: string;
  } | null>(null);

  const handleWhatsAppSubmit = () => {
    if (cart.length === 0) return;
    const code = `MLR-${toPersianDigits(
      Math.floor(1000 + ((summary.total % 8999) + cart.length * 137) % 8999)
    )}`;
    const previewText = buildWhatsAppOrderMessage(cart, summary, customerNote);
    setSubmittedOrder({
      code,
      previewText,
      totalFormatted: formatToman(summary.total),
    });
    onClearCart();
    onOrderConfirmed(code);
  };

  const handleClose = () => {
    setSubmittedOrder(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="سبد خرید تمکده رویایی"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#3B2345]/25 backdrop-blur-sm"
          />

          {/* Slide-over Soap Film Drawer */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-r border-white/90 bg-gradient-to-b from-[#FFFBFD]/95 via-[#FFF7FC]/95 to-[#F7F3FF]/95 shadow-[24px_0_60px_-18px_rgba(154,96,176,0.35)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EED9F2]/70 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="soap-bubble-icon flex h-10 w-10 items-center justify-center rounded-2xl text-[#6A3D7A]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-[#3B2345]">
                    سبد خرید شما
                  </h2>
                  <p className="text-xs text-[#7C5E87]">
                    {summary.itemCount > 0
                      ? `${toPersianDigits(summary.itemCount)} آیتم انتخاب‌شده`
                      : "آماده چیدن تم تولدتون"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="بستن سبد خرید"
                className="soap-btn-glass relative flex h-10 w-10 items-center justify-center rounded-full text-[#543760] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Progress in Malayer */}
            {!submittedOrder && (
              <div className="border-b border-[#EED9F2]/60 bg-white/55 px-5 py-3">
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#5B3B68]">
                    <Truck className="h-4 w-4 text-[#D663A0]" />
                    {summary.qualifiesForFreeDelivery
                      ? "ارسال فوری در سطح شهر ملایر رایگان شد!"
                      : cart.length === 0
                        ? "ارسال رایگان در ملایر بالای ۱٬۵۰۰٬۰۰۰ تومان"
                        : `${formatToman(summary.remainingForFreeDelivery)} تا ارسال رایگان ملایر`}
                  </span>
                  <span className="font-bold text-[#7C4FD6] tabular-nums">
                    {toPersianDigits(summary.freeDeliveryProgress)}٪
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1E2F6]">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-[#FF9ECA] via-[#C9A8FF] to-[#8CEBD4] transition-all duration-300"
                    style={{ width: `${summary.freeDeliveryProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Drawer Body */}
            <div className="relative flex-1 overflow-y-auto px-5 py-4">
              {submittedOrder ? (
                <div className="relative flex flex-col items-center py-6 text-center">
                  {/* Confetti Burst */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden"
                  >
                    {CONFETTI_PIECES.map((piece, idx) => (
                      <span
                        key={idx}
                        className="animate-party-confetti absolute top-2 h-3 w-3 rounded-sm"
                        style={
                          {
                            backgroundColor: piece.color,
                            left: piece.left,
                            animationDelay: piece.delay,
                            "--confetti-x": piece.x,
                          } as CSSProperties
                        }
                      />
                    ))}
                  </div>

                  <div className="soap-bubble-icon mb-4 flex h-16 w-16 items-center justify-center rounded-full text-[#218C6E]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-lalezar text-2xl text-[#3A2244]">
                    سفارش شما با موفقیت آماده ارسال شد!
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#684C73]">
                    کد پیگیری دمو:{" "}
                    <strong className="font-extrabold text-[#4B2B57]">
                      {submittedOrder.code}
                    </strong>{" "}
                    · مبلغ نهایی {submittedOrder.totalFormatted}
                  </p>

                  <div className="mt-5 w-full rounded-2xl border border-white/95 bg-white/80 p-4 text-right shadow-sm">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#1E7C64]">
                      <MessageCircle className="h-4 w-4" />
                      <span>پیش‌نمایش پیام آماده برای واتساپ ملایر:</span>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs leading-6 text-[#4A3256]">
                      {submittedOrder.previewText}
                    </pre>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="soap-btn-primary relative mt-6 h-11 w-full rounded-2xl text-sm font-bold"
                  >
                    بازگشت به فروشگاه
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="soap-bubble-icon mb-4 flex h-16 w-16 items-center justify-center rounded-full text-[#C878B4]">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h3 className="text-base font-bold text-[#3B2345]">
                    سبد خریدتون هنوز خالیه!
                  </h3>
                  <p className="mt-2 max-w-[240px] text-xs leading-6 text-[#765A80]">
                    از تم‌های پاستلی و بادکنک‌آرایی‌های ملایر انتخاب کنید تا
                    جشن‌تون رو رویایی کنیم.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="soap-btn-glass relative mt-5 h-10 rounded-2xl px-5 text-xs font-bold"
                  >
                    مشاهده محصولات
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-white/95 bg-white/80 p-3 shadow-[0_8px_20px_-14px_rgba(182,118,194,0.35)]"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white">
                        <ProductVisual
                          imageSrc={item.imageSrc}
                          illustrationId={item.illustrationId}
                          alt={item.title}
                          accentTint={item.accentTint}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate text-xs font-bold text-[#3B2345] sm:text-sm">
                            {item.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`حذف ${item.title} از سبد خرید`}
                            className="shrink-0 rounded-lg p-1 text-[#9978A4] transition-colors hover:bg-pink-50 hover:text-[#D14882]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="mt-0.5 truncate text-[11px] text-[#7D6188]">
                          {item.subtitle}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#4B2B57] tabular-nums">
                            {formatToman(item.unitPrice * item.quantity)}
                          </span>

                          <div className="flex items-center gap-1.5 rounded-xl border border-[#F0D9F4] bg-[#FFF8FC] p-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label={`افزایش تعداد ${item.title} در سبد`}
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#523360] shadow-sm hover:bg-pink-50"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-bold text-[#3B2345] tabular-nums">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label={`کاهش تعداد ${item.title} در سبد`}
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#523360] shadow-sm hover:bg-pink-50"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Optional Malayer delivery note */}
                  <div className="pt-2">
                    <label
                      htmlFor="malayer-order-note"
                      className="mb-1.5 block text-xs font-bold text-[#5C3E69]"
                    >
                      محدوده تحویل در ملایر یا رنگ دلخواه (اختیاری)
                    </label>
                    <input
                      id="malayer-order-note"
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="مثلاً: محدوده پارک سیفیه، تحویل ساعت ۶ عصر"
                      className="h-11 w-full rounded-2xl border border-white/95 bg-white/85 px-3.5 text-xs text-[#3B2345] placeholder:text-[#A489AE] shadow-inner focus:border-[#E292C6] focus:outline-none focus:ring-2 focus:ring-[#F5C1E2]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Summary & WhatsApp CTA */}
            {!submittedOrder && cart.length > 0 && (
              <div className="border-t border-[#EED9F2]/80 bg-white/80 px-5 py-4 backdrop-blur-md">
                <div className="space-y-1.5 text-xs text-[#694E74]">
                  <div className="flex items-center justify-between">
                    <span>جمع کالاها</span>
                    <span className="font-semibold tabular-nums">
                      {formatToman(summary.subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>ارسال فوری در ملایر</span>
                    <span className="font-semibold text-[#1E7C64] tabular-nums">
                      {summary.qualifiesForFreeDelivery
                        ? "رایگان"
                        : formatToman(summary.deliveryFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#F0DDF4] pt-2 text-sm font-extrabold text-[#3B2345]">
                    <span>مبلغ قابل پرداخت</span>
                    <span className="tabular-nums">
                      {formatToman(summary.total)}
                    </span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleWhatsAppSubmit}
                  className="soap-btn-primary relative mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>ارسال سفارش از طریق واتساپ</span>
                </motion.button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
