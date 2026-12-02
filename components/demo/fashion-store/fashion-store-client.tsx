"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowDownUp,
  Filter,
  PackageSearch,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CartItem,
  CategoryFilter,
  FASHION_CATEGORIES,
  FASHION_PRODUCTS,
  FASHION_SORT_OPTIONS,
  FashionProduct,
  SortOption,
  toPersianDigits,
} from "@/lib/fashion-store";
import { FashionHeader } from "./fashion-header";
import { FashionHero } from "./fashion-hero";
import { ProductCard } from "./product-card";
import { QuickViewModal } from "./quick-view-modal";
import { CartDrawer } from "./cart-drawer";
import { TrustStrip } from "./trust-strip";
import { FashionFooter } from "./fashion-footer";

export function FashionStoreClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [selectedSort, setSelectedSort] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    // Start with 1 item pre-loaded to immediately show off the cart badge & drawer calculation
    {
      product: FASHION_PRODUCTS[1], // کیف دوشی چرم طبیعی
      selectedSize: "تک‌سایز (M)",
      selectedColor: FASHION_PRODUCTS[1].colors[0],
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] =
    useState<FashionProduct | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState<boolean>(false);

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    let result = [...FASHION_PRODUCTS];

    // Filter by Category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.englishName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          (p.tag && p.tag.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (selectedSort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, selectedSort]);

  // Cart operations
  const handleAddToCart = (
    product: FashionProduct,
    selectedSize: string,
    selectedColor: { name: string; hex: string },
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor.name === selectedColor.name
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          product,
          selectedSize,
          selectedColor,
          quantity,
        },
      ];
    });

    // Auto open cart drawer to reward user action
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = quantity;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenQuickView = (product: FashionProduct) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const totalCartCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] flex flex-col font-sans">
      {/* 1. Sticky Store Header */}
      <FashionHeader
        activeCategory={selectedCategory}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Editorial Split Hero */}
      <FashionHero
        onExploreCollection={() => {
          const el = document.getElementById("products-catalog");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        onSelectHeroProduct={() => handleOpenQuickView(FASHION_PRODUCTS[0])}
      />

      {/* 3. Main Catalog Section */}
      <main
        id="products-catalog"
        className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8"
      >
        {/* Interactive Filter & Sort Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
          {/* Category Pills (Tabs) */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 md:pb-0 fashion-custom-scrollbar">
            {FASHION_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isSelected
                      ? "bg-[#111111] text-white shadow-sm"
                      : "bg-white text-[#555555] border border-[#DDDDDD] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Sort Dropdown & Counter */}
          <div className="flex items-center justify-between md:justify-end gap-3">
            <span className="text-xs text-[#777777] hidden sm:inline">
              نمایش {toPersianDigits(filteredProducts.length)} محصول
            </span>

            {/* Sort Selector */}
            <div className="relative flex items-center bg-white border border-[#D5D5D5] rounded-full px-3 py-1.5 shadow-2xs hover:border-[#111111] transition-colors">
              <ArrowDownUp className="w-3.5 h-3.5 text-[#777777] ml-2 shrink-0" />
              <label htmlFor="sort-select" className="sr-only">
                مرتب‌سازی محصولات
              </label>
              <select
                id="sort-select"
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as SortOption)}
                className="bg-transparent text-xs text-[#111111] font-medium focus:outline-none cursor-pointer pl-2 pr-1"
              >
                {FASHION_SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active Search Filter Pill if searching */}
        {searchQuery.trim() && (
          <div className="flex items-center gap-2 text-xs bg-white border border-[#E0E0E0] p-3 rounded-xl">
            <Search className="w-4 h-4 text-[#888888]" />
            <span className="text-[#666666]">نتایج جستجو برای:</span>
            <span className="font-bold text-[#111111]">
              «{searchQuery.trim()}»
            </span>
            <button
              onClick={() => setSearchQuery("")}
              className="mr-auto inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-800"
            >
              <X className="w-3.5 h-3.5" />
              <span>حذف فیلتر</span>
            </button>
          </div>
        )}

        {/* 4. Curated 8-Item Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4 bg-white border border-[#EBEBEB] rounded-2xl">
            <PackageSearch className="w-12 h-12 text-[#999999] mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#111111]">
                محصولی مطابق با فیلتر شما یافت نشد
              </h3>
              <p className="text-xs text-[#777777]">
                لطفاً عبارت جستجو را تغییر دهید یا دسته‌بندی دیگری را انتخاب نمایید.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-5 py-2.5 bg-[#111111] text-white rounded-full text-xs font-semibold hover:bg-[#252525] transition-colors"
            >
              مشاهده تمامی محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={handleOpenQuickView}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

        {/* Editorial Mid-Page Manifesto Banner */}
        <section className="relative my-12 rounded-2xl bg-[#111111] text-white p-8 sm:p-12 overflow-hidden shadow-xl">
          <div className="max-w-2xl space-y-4 relative z-10 text-right">
            <span className="text-xs font-mono uppercase tracking-widest text-[#999999]">
              ATELIER PHILOSOPHY
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              کیفیت، تنها ترندی است که هرگز کهنه نمی‌شود.
            </h2>
            <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed">
              ما در نوآر استودیو باور داریم کمد لباس هوشمند بر پایه قطعاتی ماندگار، بی‌زمان و سازگار با یکدیگر بنا می‌شود؛ نه فست‌فشن‌های یک‌بارمصرف. هر تکه با تضمین عمر طولانی و اصالت الیاف تقدیم شما می‌شود.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <span className="inline-block w-8 h-[1px] bg-white/40" />
              <span className="text-xs font-serif italic text-[#AAAAAA]">
                تولید محدود با نظارت انحصاری استودیو نوآر
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Business Value Trust Strip */}
      <TrustStrip />

      {/* 6. Refined Store Footer */}
      <FashionFooter />

      {/* 7. Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* 8. Cart Slide-over Drawer */}
      <CartDrawer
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
