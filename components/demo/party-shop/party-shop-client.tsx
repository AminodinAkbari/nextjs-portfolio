"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  Clock,
  Heart,
  Instagram,
  MapPin,
  MessageCircle,
  Send,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";

import { CartDrawer } from "@/components/demo/party-shop/cart-drawer";
import { CustomPackageBuilder } from "@/components/demo/party-shop/custom-package-builder";
import { ProductCard } from "@/components/demo/party-shop/product-card";
import { HeroFloatingDecorations } from "@/components/demo/party-shop/soap-film-visuals";
import {
  PARTY_CATEGORIES,
  PARTY_PRODUCTS,
  SHOP_INFO,
  addToCart,
  calculateCartSummary,
  filterProductsByCategory,
  removeFromCart,
  toPersianDigits,
  updateCartQuantity,
  type CartItem,
  type PartyCategoryId,
  type PartyProduct,
} from "@/lib/party-shop";

export function PartyShopClient() {
  const [activeCategory, setActiveCategory] = useState<PartyCategoryId>("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const summary = useMemo(() => calculateCartSummary(cart), [cart]);

  const filteredProducts = useMemo(
    () => filterProductsByCategory(PARTY_PRODUCTS, activeCategory),
    [activeCategory]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handleAddProduct = (product: PartyProduct) => {
    setCart((prev) =>
      addToCart(prev, {
        id: product.id,
        title: product.title,
        subtitle: product.subtitle,
        unitPrice: product.price,
        imageSrc: product.imageSrc,
        illustrationId: product.illustrationId,
        accentTint: product.accentTint,
      })
    );
    showToast(`«${product.title}» به سبد خرید اضافه شد`);
  };

  const handleAddCustomPackage = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => addToCart(prev, item));
    setCartOpen(true);
    showToast(`«${item.title}» در سبد خرید شما قرار گرفت`);
  };

  const handleUpdateQuantity = (id: string, nextQty: number) => {
    setCart((prev) => updateCartQuantity(prev, id, nextQty));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => removeFromCart(prev, id));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(
        exists ? "از علاقه‌مندی‌ها حذف شد" : "به لیست علاقه‌مندی‌ها اضافه شد"
      );
      return next;
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip pb-20">
      {/* 1. Cute Top Announcement Bar */}
      <div className="soap-announcement-strip px-4 py-2 text-center text-xs font-semibold text-[#4B2C57] sm:text-[13px]">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
          <Truck className="h-4 w-4 shrink-0 text-[#C85394]" />
          <span>
            ارسال فوری در سطح شهر ملایر · ارسال رایگان برای سفارش‌های بالای{" "}
            <strong className="font-extrabold">۱٬۵۰۰٬۰۰۰ تومان</strong>
          </span>
        </div>
      </div>

      {/* Clean 3-Zone Boutique Header */}
      <header className="sticky top-0 z-40 border-b border-white/80 bg-[#FFFBFD]/78 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-lalezar text-2xl tracking-normal text-[#3D2248] whitespace-nowrap shrink-0"
          >
            {SHOP_INFO.brandName}
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="منوی اصلی بوتیک"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E426B]"
          >
            <a
              href="#categories"
              className="transition-colors hover:text-[#C84B90] whitespace-nowrap shrink-0"
            >
              تم‌ها
            </a>
            <a
              href="#products"
              className="transition-colors hover:text-[#C84B90] whitespace-nowrap shrink-0"
            >
              محصولات
            </a>
            <a
              href="#custom-package"
              className="transition-colors hover:text-[#C84B90] whitespace-nowrap shrink-0"
            >
              پکیج اختصاصی
            </a>
            <a
              href="#boutique-footer"
              className="transition-colors hover:text-[#C84B90] whitespace-nowrap shrink-0"
            >
              تماس با ما
            </a>
          </nav>

          {/* Zone 3: 1 Primary Soap Film Action Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCartOpen(true)}
            aria-label={`باز کردن سبد خرید (${toPersianDigits(summary.itemCount)} کالا)`}
            className="soap-btn-primary relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-bold whitespace-nowrap sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>سبد خرید</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/90 px-1.5 text-[11px] font-extrabold text-[#572B66] tabular-nums shadow-sm">
              {toPersianDigits(summary.itemCount)}
            </span>
          </motion.button>
        </div>
      </header>

      <main id="top">
        {/* 2. Hero Section */}
        <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
          <HeroFloatingDecorations />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Editorial Copy */}
            <div className="space-y-6 text-right lg:col-span-6">
              {/* Local Malayer Highlight Badge (Soap Film) */}
              <div className="soap-btn-glass relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#5D376B]">
                <MapPin className="h-3.5 w-3.5 text-[#D85A99]" />
                <span>ارسال فوری در سطح شهر ملایر</span>
                <span aria-hidden="true" className="text-[#C7A6D4]">
                  ·
                </span>
                <span className="text-[#7E5B8C]">تحویل زیر ۲ ساعت</span>
              </div>

              <h1
                className="font-lalezar text-4xl leading-[1.22] text-[#3A2244] sm:text-5xl lg:text-[56px]"
                style={{ textWrap: "balance" }}
              >
                تولدِ رویایی‌ات رو با تم‌های پاستلی و خاص بساز!
              </h1>

              <p className="max-w-xl text-sm leading-8 text-[#5F466B] sm:text-base">
                بوتیک لوازم تولد، تم‌های دخترونه، شمع‌های دست‌ساز و
                بادکنک‌آرایی‌های مدرن در قلب{" "}
                <strong className="font-bold text-[#442650]">ملایر</strong>.
                همه‌چیز برای یک میز تولد عروسکی، عکس‌های بی‌نقص و یک خاطره
                شیرین آماده است.
              </p>

              {/* Glossy Soap Film CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToSection("products")}
                  className="soap-btn-primary relative inline-flex h-12 items-center gap-2 rounded-2xl px-6 text-sm font-extrabold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
                >
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>مشاهده تم‌ها</span>
                  <ArrowDown className="h-4 w-4 shrink-0" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToSection("custom-package")}
                  className="soap-btn-glass relative inline-flex h-12 items-center gap-2 rounded-2xl px-6 text-sm font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
                >
                  <span>سفارش پکیج اختصاصی</span>
                </motion.button>
              </div>

              {/* Quiet Boutique Trust Line (No Pill Clutter) */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs font-medium text-[#7B5E86]">
                <span>بادکنک‌های لاتکس کره‌ای بدون بو</span>
                <span aria-hidden="true">·</span>
                <span>چیدمان هماهنگ رنگ‌بندی</span>
                <span aria-hidden="true">·</span>
                <span>مشاوره رایگان تم در واتساپ</span>
              </div>
            </div>

            {/* Hero Visual Showcase Frame */}
            <div className="lg:col-span-6">
              <div className="soap-card overflow-hidden rounded-[34px] p-3 sm:p-4">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-white/95 bg-gradient-to-br from-[#FFEBF5] via-[#F4ECFF] to-[#FFF8DF]">
                  {!heroImgFailed ? (
                    <img
                      src="/demo/party-shop/hero-boutique.jpg"
                      alt="چیدمان تم تولد پاستلی و بادکنک‌آرایی بوتیک تمکده رویایی ملایر"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                      <Sparkles className="h-10 w-10 text-[#D473A7]" />
                      <p className="font-lalezar text-2xl text-[#4B2B57]">
                        تمکده رویایی ملایر
                      </p>
                    </div>
                  )}

                  {/* Subtle Bottom Glass Caption */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/90 bg-white/78 px-4 py-2.5 shadow-sm backdrop-blur-md">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-[#3B2345]">
                        کالکشن جدید بهار و تابستان ملایر
                      </p>
                      <p className="truncate text-[11px] text-[#6E517A]">
                        بیش از ۴۰ ترکیب رنگ پاستلی و مرواریدی آماده ارسال
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#C84B90] tabular-nums">
                      از ۱۴۵٬۰۰۰ تومان
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Shop by Theme Categories */}
        <section
          id="categories"
          aria-labelledby="categories-heading"
          className="mx-auto max-w-6xl px-4 pb-6 pt-4 sm:px-6 lg:px-8"
        >
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2
                id="categories-heading"
                className="font-lalezar text-2xl text-[#3A2244] sm:text-3xl"
              >
                دسته‌بندی تم‌های پرطرفدار
              </h2>
              <p className="mt-1 text-xs text-[#72557E] sm:text-sm">
                تم محبوب خودتون رو انتخاب کنید تا محصولات هماهنگ نمایش داده بشن
              </p>
            </div>
            {wishlistIds.length > 0 && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C84B90]">
                <Heart className="h-3.5 w-3.5 fill-[#E85C9A] text-[#E85C9A]" />
                <span>
                  {toPersianDigits(wishlistIds.length)} مورد در علاقه‌مندی‌ها
                </span>
              </div>
            )}
          </div>

          <div
            role="group"
            aria-label="فیلتر دسته‌بندی تم‌های تولد"
            className="flex flex-wrap gap-2.5"
          >
            {PARTY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count =
                category.id === "all"
                  ? PARTY_PRODUCTS.length
                  : PARTY_PRODUCTS.filter((p) => p.category === category.id)
                      .length;

              return (
                <motion.button
                  key={category.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`relative inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-bold whitespace-nowrap sm:px-5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA] ${
                    isActive
                      ? "soap-btn-primary ring-2 ring-white"
                      : "soap-btn-glass"
                  }`}
                >
                  <span>{category.label}</span>
                  <span className="text-[11px] font-semibold text-[#7A5684] tabular-nums">
                    ({toPersianDigits(count)})
                  </span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* 4. Featured Products Grid */}
        <section
          id="products"
          aria-labelledby="products-heading"
          className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <div>
              <h2
                id="products-heading"
                className="font-lalezar text-2xl text-[#3A2244] sm:text-3xl"
              >
                محصولات پرفروش
              </h2>
              <p className="mt-1 text-xs text-[#72557E] sm:text-sm">
                نمایش {toPersianDigits(filteredProducts.length)} محصول منتخب و
                آماده ارسال فوری
              </p>
            </div>
            {activeCategory !== "all" && (
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="text-xs font-bold text-[#C84B90] underline underline-offset-4 hover:text-[#9F326F] whitespace-nowrap"
              >
                مشاهده همه تم‌ها
              </button>
            )}
          </div>

          <div
            data-testid="products-grid"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredProducts.map((product) => {
              const cartEntry = cart.find((c) => c.id === product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartQuantity={cartEntry?.quantity ?? 0}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddProduct}
                  onUpdateQuantity={handleUpdateQuantity}
                />
              );
            })}
          </div>
        </section>

        {/* 6. Custom Party Package Banner */}
        <CustomPackageBuilder onAddCustomPackage={handleAddCustomPackage} />
      </main>

      {/* 7. Boutique Footer */}
      <footer
        id="boutique-footer"
        className="mx-auto mt-8 max-w-6xl px-4 pb-8 sm:px-6 lg:px-8"
      >
        <div className="soap-card rounded-[30px] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="space-y-3 md:col-span-7">
              <div className="font-lalezar text-2xl text-[#3A2244]">
                {SHOP_INFO.fullBrandTitle}
              </div>
              <p className="max-w-lg text-xs leading-7 text-[#644970] sm:text-sm">
                مرجع تخصصی تم‌های تولد پاستلی، بادکنک‌آرایی مدرن و اکسسوری‌های
                عکاسی تولد در ملایر. با عشق و ظرافت برای لحظه‌های ماندگار شما.
              </p>

              <div className="space-y-2 pt-1 text-xs text-[#4F355B] sm:text-[13px]">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D45B9A]" />
                  <span>{SHOP_INFO.address}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B62D9]" />
                  <span>{SHOP_INFO.workingHours}</span>
                </div>
              </div>
            </div>

            {/* Social Soap-Bubble Icon Buttons */}
            <div className="flex flex-col gap-4 md:col-span-5 md:items-end">
              <div className="text-xs font-bold text-[#5D3F6A] md:text-left">
                ثبت سفارش مستقیم و مشاوره چیدمان:
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  href={SHOP_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="صفحه اینستاگرام تمکده رویایی ملایر"
                  className="soap-bubble-icon inline-flex h-12 items-center gap-2 rounded-full px-4 text-xs font-bold text-[#552E64]"
                >
                  <Instagram className="h-4 w-4 text-[#D64F8E]" />
                  <span dir="ltr">{SHOP_INFO.instagramHandle}</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  href={`https://wa.me/${SHOP_INFO.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="واتساپ تمکده رویایی ملایر"
                  className="soap-bubble-icon flex h-12 w-12 items-center justify-center rounded-full text-[#1E8264]"
                >
                  <MessageCircle className="h-5 w-5" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  href={SHOP_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="کانال تلگرام تمکده رویایی ملایر"
                  className="soap-bubble-icon flex h-12 w-12 items-center justify-center rounded-full text-[#3D7AC8]"
                >
                  <Send className="h-5 w-5" />
                </motion.a>
              </div>
              <p className="text-[11px] text-[#83668F]">
                شماره واتساپ فروشگاه:{" "}
                <span dir="ltr" className="font-bold">
                  {SHOP_INFO.whatsappNumberDisplay}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#EEDAF3]/70 pt-4 text-[11px] text-[#886B94] sm:flex-row">
            <span>© ۱۴۰۵ {SHOP_INFO.fullBrandTitle} · تمامی حقوق محفوظ است.</span>
            <span className="font-medium">طراحی شده به عنوان دمو</span>
          </div>
        </div>
      </footer>

      {/* Floating Cute Soap Film Cart Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.93 }}
        onClick={() => setCartOpen(true)}
        aria-label={`سبد خرید شناور (${toPersianDigits(summary.itemCount)} کالا)`}
        className="soap-btn-primary fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2.5 rounded-full px-5 text-sm font-extrabold shadow-[0_16px_34px_-10px_rgba(202,110,180,0.62)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E587BA]"
      >
        <ShoppingBag className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">سبد خرید</span>
        <span
          data-testid="floating-cart-count"
          className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-[#4B2B57] tabular-nums shadow-sm"
        >
          {toPersianDigits(summary.itemCount)}
        </span>
      </motion.button>

      {/* Cute Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="soap-card fixed bottom-24 right-5 left-5 z-50 mx-auto flex max-w-sm items-center justify-center gap-2 rounded-2xl px-4 py-3 text-center text-xs font-bold text-[#3D2248] sm:left-auto sm:right-6"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[#D85A99]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Slide-over Interactive Mini Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        summary={summary}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderConfirmed={(code) =>
          showToast(`سفارش ${code} آماده ارسال در واتساپ شد`)
        }
      />
    </div>
  );
}
