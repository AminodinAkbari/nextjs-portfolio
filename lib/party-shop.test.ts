import assert from "node:assert/strict";
import test from "node:test";

import {
  CUSTOM_PALETTES,
  FREE_DELIVERY_THRESHOLD_TOMAN,
  GUEST_TIERS,
  MALAYER_DELIVERY_FEE_TOMAN,
  PARTY_PRODUCTS,
  addToCart,
  buildCustomPackageItem,
  buildWhatsAppOrderMessage,
  calculateCartSummary,
  filterProductsByCategory,
  formatToman,
  removeFromCart,
  toPersianDigits,
  updateCartQuantity,
} from "./party-shop";

test("toPersianDigits converts ASCII digits to Persian numerals", () => {
  assert.equal(toPersianDigits(450000), "۴۵۰۰۰۰");
  assert.equal(toPersianDigits("0918-442-7890"), "۰۹۱۸-۴۴۲-۷۸۹۰");
});

test("formatToman formats amounts with Persian digits and thousands separator", () => {
  assert.equal(formatToman(450_000), "۴۵۰٬۰۰۰ تومان");
  assert.equal(formatToman(1_500_000), "۱٬۵۰۰٬۰۰۰ تومان");
  assert.equal(formatToman(0), "۰ تومان");
});

test("filterProductsByCategory returns all items or strictly matching category items", () => {
  assert.equal(
    filterProductsByCategory(PARTY_PRODUCTS, "all").length,
    PARTY_PRODUCTS.length
  );
  const butterflyItems = filterProductsByCategory(PARTY_PRODUCTS, "butterfly");
  assert.ok(butterflyItems.length >= 2);
  assert.ok(butterflyItems.every((item) => item.category === "butterfly"));
});

test("cart mutations add, increment, update, and remove items cleanly", () => {
  const first = PARTY_PRODUCTS[0];
  let cart = addToCart([], {
    id: first.id,
    title: first.title,
    subtitle: first.subtitle,
    unitPrice: first.price,
    imageSrc: first.imageSrc,
    accentTint: first.accentTint,
  });

  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addToCart(cart, {
    id: first.id,
    title: first.title,
    subtitle: first.subtitle,
    unitPrice: first.price,
    imageSrc: first.imageSrc,
    accentTint: first.accentTint,
  });
  assert.equal(cart[0].quantity, 2);

  cart = updateCartQuantity(cart, first.id, 3);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartQuantity(cart, first.id, 0);
  assert.equal(cart.length, 0);

  const restored = addToCart([], {
    id: first.id,
    title: first.title,
    subtitle: first.subtitle,
    unitPrice: first.price,
    accentTint: first.accentTint,
  });
  assert.equal(removeFromCart(restored, first.id).length, 0);
});

test("calculateCartSummary applies Malayer delivery fee below threshold and free delivery at/above threshold", () => {
  const emptySummary = calculateCartSummary([]);
  assert.equal(emptySummary.itemCount, 0);
  assert.equal(emptySummary.total, 0);
  assert.equal(emptySummary.qualifiesForFreeDelivery, false);

  const belowCart = [
    {
      id: "a",
      title: "محصول اول",
      subtitle: "",
      unitPrice: 450_000,
      quantity: 2,
      accentTint: "#FFE3F1",
    },
  ];
  const belowSummary = calculateCartSummary(belowCart);
  assert.equal(belowSummary.subtotal, 900_000);
  assert.equal(belowSummary.deliveryFee, MALAYER_DELIVERY_FEE_TOMAN);
  assert.equal(belowSummary.total, 900_000 + MALAYER_DELIVERY_FEE_TOMAN);
  assert.equal(
    belowSummary.remainingForFreeDelivery,
    FREE_DELIVERY_THRESHOLD_TOMAN - 900_000
  );
  assert.equal(belowSummary.qualifiesForFreeDelivery, false);

  const freeCart = [
    {
      id: "b",
      title: "پکیج VIP",
      subtitle: "",
      unitPrice: 1_890_000,
      quantity: 1,
      accentTint: "#ECE0FF",
    },
  ];
  const freeSummary = calculateCartSummary(freeCart);
  assert.equal(freeSummary.deliveryFee, 0);
  assert.equal(freeSummary.total, 1_890_000);
  assert.equal(freeSummary.qualifiesForFreeDelivery, true);
  assert.equal(freeSummary.freeDeliveryProgress, 100);
});

test("custom package builder and WhatsApp message include palette, items, and Persian total", () => {
  const item = buildCustomPackageItem(CUSTOM_PALETTES[1], GUEST_TIERS[1]);
  assert.match(item.title, /یاسی رویایی/);
  assert.equal(item.unitPrice, GUEST_TIERS[1].price);

  const cart = addToCart([], item);
  const summary = calculateCartSummary(cart);
  const message = buildWhatsAppOrderMessage(
    cart,
    summary,
    "محدوده پارک سیفیه - ساعت ۶ عصر"
  );

  assert.match(message, /تمکده رویایی ملایر/);
  assert.match(message, /یاسی رویایی/);
  assert.match(message, /پارک سیفیه/);
  assert.match(message, /تومان/);
});
