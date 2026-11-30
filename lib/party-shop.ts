export type PartyCategoryId =
  | "all"
  | "pastel-girl"
  | "kuromi-kitty"
  | "butterfly"
  | "minimal-cream"
  | "balloons";

export interface PartyCategory {
  id: PartyCategoryId;
  label: string;
  shortDesc: string;
}

export type CustomIllustrationId =
  | "confetti-popper"
  | "foil-bouquet"
  | "pearl-gift-box";

export interface PartyProduct {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<PartyCategoryId, "all">;
  categoryLabel: string;
  price: number; // in Iranian Toman
  inStock: boolean;
  isBestseller?: boolean;
  imageSrc?: string;
  illustrationId?: CustomIllustrationId;
  accentTint: string;
  includesText: string;
}

export interface CustomPalette {
  id: string;
  name: string;
  tagline: string;
  swatches: [string, string, string, string];
  cardGradient: string;
  borderGlow: string;
  accentColor: string;
  badgeText: string;
}

export interface GuestTier {
  id: "10" | "20" | "30";
  label: string;
  price: number;
  contents: string[];
}

export interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  imageSrc?: string;
  illustrationId?: CustomIllustrationId;
  accentTint: string;
  isCustomPackage?: boolean;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  freeDeliveryThreshold: number;
  remainingForFreeDelivery: number;
  qualifiesForFreeDelivery: boolean;
  freeDeliveryProgress: number; // 0 to 100
}

export const FREE_DELIVERY_THRESHOLD_TOMAN = 1_500_000;
export const MALAYER_DELIVERY_FEE_TOMAN = 65_000;

export const SHOP_INFO = {
  brandName: "تمکده رویایی",
  cityName: "ملایر",
  fullBrandTitle: "تمکده رویایی ملایر",
  address: "ملایر، خیابان شهدا، نرسیده به پارک سیفیه، پاساژ یاس، طبقه اول، واحد ۱۲",
  workingHours: "همه‌روزه ۱۰:۰۰ تا ۲۱:۰۰ · جمعه‌ها ۱۶:۰۰ تا ۲۱:۰۰",
  instagramHandle: "@tamkadeh.royaei.malayer",
  instagramUrl: "https://instagram.com/tamkadeh.royaei.malayer",
  telegramUrl: "https://t.me/tamkadeh_royaei_malayer",
  whatsappNumberDisplay: "۰۹۱۸-۴۴۲-۷۸۹۰",
  whatsappDigits: "989184427890",
} as const;

export const PARTY_CATEGORIES: PartyCategory[] = [
  { id: "all", label: "همه تم‌ها", shortDesc: "کلکسیون کامل" },
  { id: "pastel-girl", label: "تم دخترونه پاستلی", shortDesc: "پنبه‌ای و صورتی" },
  { id: "kuromi-kitty", label: "کرومی و کیتی", shortDesc: "کیوت و فانتزی" },
  { id: "butterfly", label: "پروانه‌ای", shortDesc: "هولوگرامی و ظریف" },
  { id: "minimal-cream", label: "مینیمال کرم", shortDesc: "شیک و ترندی" },
  { id: "balloons", label: "بادکنک‌آرایی", shortDesc: "ماکارون و بوبو" },
];

export const PARTY_PRODUCTS: PartyProduct[] = [
  {
    id: "pastel-balloon-arch",
    title: "ست طاق بادکنک ماکارون پاستلی",
    subtitle: "۷۰ عددی به همراه ریسه و بادکنک شفاف بوبو",
    category: "balloons",
    categoryLabel: "بادکنک‌آرایی",
    price: 450_000,
    inStock: true,
    isBestseller: true,
    imageSrc: "/demo/party-shop/balloon-arch.jpg",
    accentTint: "#FFE3F1",
    includesText: "بادکنک لاتکس ماکارون، بوبو، ریسه ۵ متری",
  },
  {
    id: "kuromi-kitty-tableware",
    title: "ست پذیرایی کرومی و کیتی پاپیونی",
    subtitle: "بشقاب لبه‌دالبر، لیوان و دستمال ۱۰ نفره",
    category: "kuromi-kitty",
    categoryLabel: "کرومی و کیتی",
    price: 385_000,
    inStock: true,
    isBestseller: true,
    imageSrc: "/demo/party-shop/kuromi-kitty-set.jpg",
    accentTint: "#ECE0FF",
    includesText: "۱۰ بشقاب، ۱۰ لیوان، ۲۰ دستمال طرح پاپیون",
  },
  {
    id: "holographic-butterfly-topper",
    title: "تاپر کیک پروانه هولوگرامی و تاج مرواریدی",
    subtitle: "پک ۱۲ تایی پروانه سه‌بعدی با درخشش صدفی",
    category: "butterfly",
    categoryLabel: "پروانه‌ای",
    price: 185_000,
    inStock: true,
    isBestseller: true,
    imageSrc: "/demo/party-shop/butterfly-topper.jpg",
    accentTint: "#E3F6FF",
    includesText: "۱۲ پروانه سه‌بعدی، مینی تاج، میله شفاف",
  },
  {
    id: "spiral-bow-candles",
    title: "شمع تولد پیچ‌دار صدفی و پاپیونی",
    subtitle: "پک ۶ عددی رنگ‌های پاستلی بدون دود و اشک",
    category: "pastel-girl",
    categoryLabel: "تم دخترونه پاستلی",
    price: 145_000,
    inStock: true,
    imageSrc: "/demo/party-shop/aesthetic-candles.jpg",
    accentTint: "#FFF1CE",
    includesText: "۶ شمع پیچ‌دار با پاپیون ساتن مینی",
  },
  {
    id: "minimal-cream-suite",
    title: "پکیج تولد مینیمال کرم و شامپاینی",
    subtitle: "ریسه پارچه‌ای، بادکنک قلب مات و ظروف کرم",
    category: "minimal-cream",
    categoryLabel: "مینیمال کرم",
    price: 620_000,
    inStock: true,
    isBestseller: true,
    imageSrc: "/demo/party-shop/minimal-cream-set.jpg",
    accentTint: "#F9EFE2",
    includesText: "ریسه کتان، بادکنک قلب، ظروف ۱۰ نفره کرم",
  },
  {
    id: "iridescent-confetti-poppers",
    title: "پک ۳ عددی کاغذپاش صدفی و قلبی",
    subtitle: "پرتاب نرم پولک‌های پاستلی و هولوگرامی برای عکاسی",
    category: "pastel-girl",
    categoryLabel: "تم دخترونه پاستلی",
    price: 165_000,
    inStock: true,
    illustrationId: "confetti-popper",
    accentTint: "#FFE7F4",
    includesText: "۳ عدد کاغذپاش ایمن با کاغذ صدفی",
  },
  {
    id: "rainbow-foil-bouquet",
    title: "دسته بادکنک فویلی قلب و ستاره صدفی",
    subtitle: "پک ۶ عددی مناسب باد هلیوم همراه روبان ساتن",
    category: "balloons",
    categoryLabel: "بادکنک‌آرایی",
    price: 320_000,
    inStock: true,
    illustrationId: "foil-bouquet",
    accentTint: "#E1FBF3",
    includesText: "۳ قلب صدفی، ۲ ستاره، ۱ بادکنک شفاف",
  },
  {
    id: "pearl-bow-gift-boxes",
    title: "گیفت باکس پروانه‌ای و روبان مرواریدی",
    subtitle: "بسته ۱۰ عددی جعبه یادگاری مهمان‌ها",
    category: "butterfly",
    categoryLabel: "پروانه‌ای",
    price: 240_000,
    inStock: true,
    illustrationId: "pearl-gift-box",
    accentTint: "#F1E6FF",
    includesText: "۱۰ جعبه لمینت صدفی، روبان حریر و تگ اسم",
  },
];

export const CUSTOM_PALETTES: CustomPalette[] = [
  {
    id: "cotton-pink",
    name: "پاستلی پنبه‌ای",
    tagline: "صورتی مارشمالو، سفید صدفی و طلایی شامپاینی",
    swatches: ["#FFB7D5", "#FFE5F0", "#FFF4CC", "#FFFFFF"],
    cardGradient:
      "linear-gradient(135deg, rgba(255, 224, 239, 0.85) 0%, rgba(255, 246, 250, 0.92) 52%, rgba(255, 242, 206, 0.82) 100%)",
    borderGlow: "rgba(244, 143, 189, 0.42)",
    accentColor: "#D64F8E",
    badgeText: "پرطرفدارترین در ملایر",
  },
  {
    id: "dreamy-lilac",
    name: "یاسی رویایی",
    tagline: "یاسی لطیف، بنفش کرومی و نقره‌ای هولوگرامی",
    swatches: ["#D4B5FF", "#EFE3FF", "#C4E7FF", "#FFFFFF"],
    cardGradient:
      "linear-gradient(135deg, rgba(232, 217, 255, 0.86) 0%, rgba(248, 244, 255, 0.92) 52%, rgba(214, 240, 255, 0.82) 100%)",
    borderGlow: "rgba(167, 130, 240, 0.42)",
    accentColor: "#7C4FD6",
    badgeText: "محبوب تم کرومی و پروانه‌ای",
  },
  {
    id: "vanilla-minimal",
    name: "وانیلی مینیمال",
    tagline: "کرم کره‌ای، بژ گرم و مرواریدی مات",
    swatches: ["#F7E3BA", "#FFF6E5", "#EBD8C3", "#FFFFFF"],
    cardGradient:
      "linear-gradient(135deg, rgba(253, 240, 213, 0.88) 0%, rgba(255, 251, 244, 0.94) 52%, rgba(244, 229, 213, 0.85) 100%)",
    borderGlow: "rgba(218, 179, 120, 0.42)",
    accentColor: "#9E6B2D",
    badgeText: "مناسب عکاسی مینیمال",
  },
  {
    id: "spring-mint",
    name: "نعنایی بهاری",
    tagline: "سبز نعنایی، آبی آسمانی و زرد لیمویی ملایم",
    swatches: ["#B6F2DF", "#E0FAF2", "#FFF4C4", "#FFFFFF"],
    cardGradient:
      "linear-gradient(135deg, rgba(208, 248, 236, 0.85) 0%, rgba(244, 253, 250, 0.93) 52%, rgba(255, 246, 206, 0.82) 100%)",
    borderGlow: "rgba(96, 198, 169, 0.4)",
    accentColor: "#238A71",
    badgeText: "تازه، شاد و خاص",
  },
];

export const GUEST_TIERS: GuestTier[] = [
  {
    id: "10",
    label: "پکیج ۱۰ نفره",
    price: 890_000,
    contents: [
      "طاق بادکنک پاستلی با ترکیب رنگ انتخابی شما",
      "ست کامل بشقاب، لیوان و دستمال ۱۰ نفره",
      "شمع پیچ‌دار صدفی + تاپر کیک هماهنگ",
      "ریسه تولدت مبارک با روبان ساتن",
    ],
  },
  {
    id: "20",
    label: "پکیج ۲۰ نفره",
    price: 1_390_000,
    contents: [
      "طاق بادکنک دوطبقه + ۲ بادکنک شفاف بوبو",
      "ست کامل پذیرایی ۲۰ نفره با طرح اختصاصی",
      "۲ بسته شمع پاپیونی + تاپر پروانه هولوگرامی",
      "ریسه اسم اختصاصی + ۳ عدد کاغذپاش صدفی",
    ],
  },
  {
    id: "30",
    label: "پکیج VIP ۳۰ نفره",
    price: 1_890_000,
    contents: [
      "بادکنک‌آرایی کامل + دسته هلیومی قلب و ستاره",
      "ست کامل پذیرایی ۳۰ نفره + ۱۰ گیفت باکس مرواریدی",
      "پک کامل تزئین کیک + شمع و کاغذپاش عکاسی",
      "ارسال و تحویل فوری رایگان در سطح شهر ملایر",
    ],
  },
];

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatToman(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  const withCommas = safeAmount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  return `${toPersianDigits(withCommas)} تومان`;
}

export function filterProductsByCategory(
  products: PartyProduct[],
  categoryId: PartyCategoryId
): PartyProduct[] {
  if (categoryId === "all") return products;
  return products.filter((product) => product.category === categoryId);
}

export function addToCart(
  cart: CartItem[],
  item: Omit<CartItem, "quantity">,
  qty = 1
): CartItem[] {
  const increment = Math.max(1, Math.floor(qty));
  const existingIndex = cart.findIndex((entry) => entry.id === item.id);
  if (existingIndex === -1) {
    return [...cart, { ...item, quantity: increment }];
  }
  return cart.map((entry, idx) =>
    idx === existingIndex
      ? { ...entry, quantity: entry.quantity + increment }
      : entry
  );
}

export function updateCartQuantity(
  cart: CartItem[],
  id: string,
  nextQty: number
): CartItem[] {
  if (nextQty <= 0) {
    return cart.filter((entry) => entry.id !== id);
  }
  return cart.map((entry) =>
    entry.id === id ? { ...entry, quantity: Math.floor(nextQty) } : entry
  );
}

export function removeFromCart(cart: CartItem[], id: string): CartItem[] {
  return cart.filter((entry) => entry.id !== id);
}

export function calculateCartSummary(cart: CartItem[]): CartSummary {
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );
  const qualifiesForFreeDelivery =
    subtotal >= FREE_DELIVERY_THRESHOLD_TOMAN && subtotal > 0;
  const deliveryFee =
    subtotal === 0
      ? 0
      : qualifiesForFreeDelivery
        ? 0
        : MALAYER_DELIVERY_FEE_TOMAN;
  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_TOMAN - subtotal
  );
  const freeDeliveryProgress =
    subtotal === 0
      ? 0
      : Math.min(
          100,
          Math.round((subtotal / FREE_DELIVERY_THRESHOLD_TOMAN) * 100)
        );

  return {
    itemCount,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD_TOMAN,
    remainingForFreeDelivery,
    qualifiesForFreeDelivery,
    freeDeliveryProgress,
  };
}

export function buildCustomPackageItem(
  palette: CustomPalette,
  tier: GuestTier
): Omit<CartItem, "quantity"> {
  return {
    id: `custom-box-${palette.id}-${tier.id}`,
    title: `باکس تولد اختصاصی (${palette.name})`,
    subtitle: `${tier.label} · چیدمان سفارشی تمکده رویایی`,
    unitPrice: tier.price,
    illustrationId: "pearl-gift-box",
    accentTint: palette.swatches[1],
    isCustomPackage: true,
  };
}

export function buildWhatsAppOrderMessage(
  cart: CartItem[],
  summary: CartSummary,
  customerNote?: string
): string {
  const lines = [
    "سلام تمکده رویایی ملایر 🌸",
    "سفارش جدید من از سایت:",
    "",
    ...cart.map(
      (item, idx) =>
        `${toPersianDigits(idx + 1)}. ${item.title} × ${toPersianDigits(
          item.quantity
        )} — ${formatToman(item.unitPrice * item.quantity)}`
    ),
    "",
    `جمع سبد خرید: ${formatToman(summary.subtotal)}`,
    summary.qualifiesForFreeDelivery
      ? "ارسال فوری در سطح شهر ملایر: رایگان ✨"
      : `پیک فوری ملایر: ${formatToman(summary.deliveryFee)}`,
    `مبلغ قابل پرداخت: ${formatToman(summary.total)}`,
  ];

  const trimmedNote = customerNote?.trim();
  if (trimmedNote) {
    lines.push("", `توضیحات / محدوده تحویل: ${trimmedNote}`);
  }

  return lines.join("\n");
}
