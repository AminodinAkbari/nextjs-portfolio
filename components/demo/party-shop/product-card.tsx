"use client";

import { motion } from "framer-motion";
import { Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";

import { ProductVisual } from "@/components/demo/party-shop/soap-film-visuals";
import {
  formatToman,
  toPersianDigits,
  type PartyProduct,
} from "@/lib/party-shop";

interface ProductCardProps {
  product: PartyProduct;
  cartQuantity: number;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: PartyProduct) => void;
  onUpdateQuantity: (productId: string, nextQty: number) => void;
}

export function ProductCard({
  product,
  cartQuantity,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onUpdateQuantity,
}: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="soap-card relative group flex h-full flex-col overflow-hidden rounded-[26px] p-3.5"
    >
      {/* 4:3 Image / Visual Stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-white/90 bg-white/75 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]">
        <ProductVisual
          imageSrc={product.imageSrc}
          illustrationId={product.illustrationId}
          alt={product.title}
          accentTint={product.accentTint}
        />

        {/* Soap-bubble Wishlist Toggle Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => onToggleWishlist(product.id)}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `حذف ${product.title} از علاقه‌مندی‌ها`
              : `افزودن ${product.title} به علاقه‌مندی‌ها`
          }
          className="soap-bubble-icon absolute left-2.5 top-2.5 z-10 flex h-10 w-10 items-center justify-center rounded-full text-[#734A7C] transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted
                ? "fill-[#E85C9A] text-[#E85C9A]"
                : "text-[#7A5684]"
            }`}
          />
        </motion.button>
      </div>

      {/* Product Metadata & Actions */}
      <div className="flex flex-1 flex-col pt-3.5 px-1">
        {/* Clean unboxed category + in-stock availability metadata */}
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-[#7D6087]">
          <span className="truncate font-medium">{product.categoryLabel}</span>
          {product.inStock && (
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1E7C64]">
              <Check className="h-3.5 w-3.5" />
              موجود
            </span>
          )}
        </div>

        <h3 className="text-[15px] font-bold leading-snug text-[#392542]">
          {product.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6E5478]">
          {product.subtitle}
        </p>

        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline justify-between gap-2 border-t border-[#EED9F2]/60 pt-3">
            <span className="text-[11px] font-medium text-[#8B6C94]">
              قیمت پک کامل
            </span>
            <span className="text-base font-extrabold text-[#4B2B57] tabular-nums">
              {formatToman(product.price)}
            </span>
          </div>

          {cartQuantity > 0 ? (
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/95 bg-white/80 p-1 shadow-[inset_0_2px_4px_rgba(255,255,255,0.95),0_6px_16px_-8px_rgba(198,128,188,0.35)]">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
                aria-label={`افزایش تعداد ${product.title}`}
                className="soap-btn-primary relative flex h-10 w-10 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
              >
                <Plus className="h-4 w-4" />
              </motion.button>
              <span className="text-sm font-bold text-[#44284F] tabular-nums">
                {toPersianDigits(cartQuantity)} عدد در سبد
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
                aria-label={`کاهش تعداد ${product.title}`}
                className="soap-btn-glass relative flex h-10 w-10 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
              >
                <Minus className="h-4 w-4" />
              </motion.button>
            </div>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onAddToCart(product)}
              aria-label={`افزودن ${product.title} به سبد`}
              className="soap-btn-primary relative flex h-11 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span>افزودن به سبد</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
