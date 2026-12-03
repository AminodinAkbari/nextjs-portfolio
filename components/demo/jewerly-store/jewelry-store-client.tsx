"use client";

import React, { useMemo, useState } from "react";
import { ArrowDownUp, Search, X } from "lucide-react";
import {
  JEWELRY_CATEGORIES,
  JEWELRY_PRODUCTS,
  JEWELRY_SORT_OPTIONS,
  JewelryCartItem,
  JewelryCategoryFilter,
  JewelryProduct,
  JewelrySortOption,
  toPersianDigits,
} from "@/lib/jewerly-store";
import { JewelryHeader } from "./jewelry-header";
import { JewelryHero } from "./jewelry-hero";
import { JewelryCard } from "./jewelry-card";
import { JewelryQuickViewModal } from "./jewelry-quick-view-modal";
import { JewelryCartDrawer } from "./jewelry-cart-drawer";
import { JewelryTrustAndFooter } from "./jewelry-trust-footer";

export function JewelryStoreClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<JewelryCategoryFilter>("all");
  const [selectedSort, setSelectedSort] =
    useState<JewelrySortOption>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [cartItems, setCartItems] = useState<JewelryCartItem[]>([
    {
      product: JEWELRY_PRODUCTS[0],
      selectedSize: "۵۴",
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] =
    useState<JewelryProduct | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...JEWELRY_PRODUCTS];

    if (selectedCategory !== "all") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.englishSubtitle.toLowerCase().includes(q) ||
          item.purityLabel.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.stoneSpec.toLowerCase().includes(q)
      );
    }

    switch (selectedSort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, selectedSort]);

  const handleAddToCart = (product: JewelryProduct, selectedSize: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.selectedSize === selectedSize
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, selectedSize, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], quantity };
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenQuickView = (product: JewelryProduct) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const totalCartCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F5F3EE] flex flex-col">
      {/* 1. Haute Jewelry Sticky Header */}
      <JewelryHeader
        activeCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Dramatic Spotlight Hero Section */}
      <JewelryHero
        onExploreCollection={() => {
          const el = document.getElementById("zarrintaj-collection");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        onInspectHeroPiece={handleOpenQuickView}
      />

      {/* 3. Curated Collection & Filter Bar */}
      <main
        id="zarrintaj-collection"
        className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[rgba(212,175,55,0.22)]">
          <div className="space-y-1.5 text-right">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F3EE]">
              کلکسیون منتخب زرین‌تاج
            </h2>
            <p className="text-xs sm:text-sm text-[#A6A29A]">
              انتخاب از میان قطعات طلای ۱۸ عیار و نقره استرلینگ ۹۲۵ با شناسنامه
              اصالت
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            {/* Interactive Metal & Category Filter Bar */}
            <div
              role="tablist"
              aria-label="فیلتر دسته‌بندی جواهرات"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 jewerly-scrollbar"
            >
              {JEWELRY_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`h-10 px-4 text-xs font-semibold rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? "bg-[#D4AF37] text-[#0A0A0C] border-[#D4AF37]"
                        : "bg-[#121216] text-[#C8CDD4] border-[#1A1A20] hover:border-[rgba(212,175,55,0.45)] hover:text-[#F5F3EE]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Sort & Count */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#8E8B82] hidden sm:inline tabular-nums">
                {toPersianDigits(filteredProducts.length)} اثر
              </span>
              <div className="h-10 flex items-center bg-[#121216] border border-[#1A1A20] hover:border-[rgba(212,175,55,0.4)] rounded-sm px-3">
                <ArrowDownUp className="w-3.5 h-3.5 text-[#D4AF37] ml-2 shrink-0" />
                <label htmlFor="jewelry-sort" className="sr-only">
                  مرتب‌سازی
                </label>
                <select
                  id="jewelry-sort"
                  value={selectedSort}
                  onChange={(e) =>
                    setSelectedSort(e.target.value as JewelrySortOption)
                  }
                  className="bg-transparent text-xs text-[#F5F3EE] focus:outline-none cursor-pointer"
                >
                  {JEWELRY_SORT_OPTIONS.map((opt) => (
                    <option
                      key={opt.id}
                      value={opt.id}
                      className="bg-[#121216] text-[#F5F3EE]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Active Search Query Bar */}
        {searchQuery.trim() && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#121216] border border-[rgba(212,175,55,0.28)] rounded-sm text-xs">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#A6A29A]">نتایج جستجو برای:</span>
              <span className="font-bold text-[#F5F3EE]">
                «{searchQuery.trim()}»
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="inline-flex items-center gap-1 text-[#E6C767] hover:text-[#F5F3EE]"
            >
              <X className="w-3.5 h-3.5" />
              <span>پاک کردن</span>
            </button>
          </div>
        )}

        {/* 4. 8-Piece Curated Jewelry Showcase Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 px-6 text-center space-y-4 bg-[#121216] border border-[#1A1A20] rounded-sm">
            <p className="text-base font-bold text-[#F5F3EE]">
              قطعه‌ای مطابق با جستجوی شما یافت نشد
            </p>
            <p className="text-xs text-[#A6A29A]">
              عبارت جستجو را تغییر دهید یا تمام آثار گالری را مشاهده کنید.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-5 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A0C] rounded-sm hover:bg-[#E6C767] transition-colors"
            >
              نمایش همه آثار
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <JewelryCard
                key={product.id}
                product={product}
                onQuickView={handleOpenQuickView}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      {/* 5. Luxury Maison Guarantees & Footer */}
      <JewelryTrustAndFooter />

      {/* 6. Bespoke Jewelry Quick View Modal */}
      <JewelryQuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* 7. Velvet Slide-Over Shopping Bag */}
      <JewelryCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
