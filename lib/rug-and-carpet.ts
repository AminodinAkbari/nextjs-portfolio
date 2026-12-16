/**
 * شهر فرش ترکاشوند — Centralized data & config for the Digital Showroom demo.
 * Everything the demo renders (store info, theme tokens, catalog, banners,
 * stats and contact links) lives here so content can be edited in one place.
 *
 * Images: drop files with the exact filenames below into
 * `public/demo/rug-and-carpet/` and they will replace the placeholders
 * automatically — no code changes needed.
 */

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

export type RugThemeMode = "light" | "dark";

export type RugCategoryId = "classic" | "modern-vintage" | "neoclassic-silk";
export type RugCategoryFilter = "all" | RugCategoryId;

export type RugShaanehValue = 700 | 1200 | 1500;
export type RugShaanehFilter = "all" | RugShaanehValue;

export type RugBadge = "پرفروش" | "جدید" | "تضمین قیمت";

/** A local image slot. `aspect` is shown on the placeholder label (e.g. "3:4"). */
export interface RugImageSlot {
  src: string;
  alt: string;
  aspect: string;
}

export interface RugCategory {
  id: RugCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface RugProduct {
  id: string;
  title: string;
  category: RugCategoryId;
  /** Display label, e.g. «۱۲۰۰ شانه» */
  shaaneh: string;
  /** Numeric value used by the shaaneh filter */
  shaanehValue: RugShaanehValue;
  sizes: string;
  colorway: string;
  /** Formatted Persian Toman price or «استعلام قیمت» */
  price: string;
  /** Whether `price` is a "starting from" figure */
  priceFrom: boolean;
  badge: RugBadge;
  description: string;
  image: RugImageSlot;
}

export interface RugStat {
  id: string;
  value: string;
  label: string;
}

export interface RugValueProp {
  id: string;
  icon: "price" | "quality" | "design" | "delivery";
  title: string;
  description: string;
}

export interface RugTwinPromo {
  id: string;
  variant: "burgundy" | "emerald";
  kicker: string;
  headline: string;
  points: string[];
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  image: RugImageSlot;
}

export interface RugSpotlight {
  kicker: string;
  headline: string;
  lines: string[];
  ctaLabel: string;
  whatsappMessage: string;
  image: RugImageSlot;
}

export interface RugThemeTokens {
  bg: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryDeep: string;
  /** High-contrast accent for text/icons on surfaces */
  accentText: string;
  onPrimary: string;
  gold: string;
  goldSoft: string;
  hero: string;
  heroDeep: string;
  heroText: string;
  emerald: string;
  emeraldDeep: string;
  headerBg: string;
  shadow: string;
  placeholderA: string;
  placeholderB: string;
  placeholderLine: string;
}

/* -------------------------------------------------------------------------- */
/*                                 Theme tokens                               */
/* -------------------------------------------------------------------------- */

export const RUG_THEME_STORAGE_KEY = "torkashvand-rug-theme";

export const RUG_THEMES: Record<RugThemeMode, RugThemeTokens> = {
  light: {
    bg: "#FAF7F2",
    surface: "#FFFFFF",
    surfaceMuted: "#F4EDE2",
    text: "#2A2224",
    textMuted: "#6E625F",
    border: "#EADFCF",
    primary: "#5A1424",
    primaryDeep: "#3D0B17",
    accentText: "#5A1424",
    onPrimary: "#FAF7F2",
    gold: "#C99A4B",
    goldSoft: "#F3E6CC",
    hero: "#2B1A17",
    heroDeep: "#1A0E0D",
    heroText: "#F5EFE6",
    emerald: "#0F3D33",
    emeraldDeep: "#082A23",
    headerBg: "rgba(250, 247, 242, 0.86)",
    shadow: "rgba(61, 11, 23, 0.16)",
    placeholderA: "#F1E7D8",
    placeholderB: "#E6D5BC",
    placeholderLine: "rgba(90, 20, 36, 0.16)",
  },
  dark: {
    bg: "#120E0F",
    surface: "#1C1517",
    surfaceMuted: "#251C1F",
    text: "#F5EFE6",
    textMuted: "#B9ABA2",
    border: "#33272A",
    primary: "#7A1E32",
    primaryDeep: "#4E1020",
    accentText: "#D9B061",
    onPrimary: "#F5EFE6",
    gold: "#D9B061",
    goldSoft: "#3A2E1C",
    hero: "#1E1113",
    heroDeep: "#0D0809",
    heroText: "#F5EFE6",
    emerald: "#0F3A31",
    emeraldDeep: "#07231D",
    headerBg: "rgba(18, 14, 15, 0.82)",
    shadow: "rgba(0, 0, 0, 0.5)",
    placeholderA: "#241A1D",
    placeholderB: "#2E2125",
    placeholderLine: "rgba(217, 176, 97, 0.18)",
  },
};

/** Maps tokens to scoped CSS custom properties (applied on the demo wrapper only). */
export function getRugThemeCssVars(mode: RugThemeMode): Record<string, string> {
  const t = RUG_THEMES[mode];
  return {
    "--tk-bg": t.bg,
    "--tk-surface": t.surface,
    "--tk-surface-muted": t.surfaceMuted,
    "--tk-text": t.text,
    "--tk-text-muted": t.textMuted,
    "--tk-border": t.border,
    "--tk-primary": t.primary,
    "--tk-primary-deep": t.primaryDeep,
    "--tk-accent-text": t.accentText,
    "--tk-on-primary": t.onPrimary,
    "--tk-gold": t.gold,
    "--tk-gold-soft": t.goldSoft,
    "--tk-hero": t.hero,
    "--tk-hero-deep": t.heroDeep,
    "--tk-hero-text": t.heroText,
    "--tk-emerald": t.emerald,
    "--tk-emerald-deep": t.emeraldDeep,
    "--tk-header-bg": t.headerBg,
    "--tk-shadow": t.shadow,
    "--tk-ph-a": t.placeholderA,
    "--tk-ph-b": t.placeholderB,
    "--tk-ph-line": t.placeholderLine,
  };
}

/* -------------------------------------------------------------------------- */
/*                                 Store info                                 */
/* -------------------------------------------------------------------------- */

const IMG = "/demo/rug-and-carpet";

export const RUG_STORE_INFO = {
  name: "شهر فرش ترکاشوند",
  shortName: "ترکاشوند",
  slogan: "اصالت فرش ایرانی، در قاب خانه شما",
  heroKicker: "نمایشگاه تخصصی فرش ماشینی و دست‌باف‌نما",
  heroHeadline: "شهر فرش ترکاشوند",
  heroTagline: [
    "گنجینه‌ای از طرح‌های کلاسیک، وینتیج و نئوکلاسیک ایرانی؛",
    "با تضمین قیمت درب کارخانه و مشاوره رایگان چیدمان.",
  ],
  heroPrimaryCta: "مشاهده کلکسیون فرش‌ها",
  heroSecondaryCta: "مشاوره خرید در واتساپ",
  heroBackground: {
    src: `${IMG}/hero-bg.jpg`,
    alt: "نمای نمایشگاه شهر فرش ترکاشوند",
    aspect: "16:9",
  } satisfies RugImageSlot,
  heroFeatured: {
    title: "ترنج طلایی کاشان",
    caption: "منتخب ویژه نمایشگاه",
    shaaneh: "۱۵۰۰ شانه",
    density: "تراکم ۴۵۰۰",
    image: {
      src: `${IMG}/hero-featured-rug.jpg`,
      alt: "فرش ترنج طلایی کاشان",
      aspect: "3:4",
    } satisfies RugImageSlot,
  },

  whatsappDigits: "989120000000",
  phoneDisplay: "۰۸۱-۳۲۰۰-۰۰۰۰",
  phoneTel: "+988132000000",
  mobileDisplay: "۰۹۱۲-۰۰۰-۰۰۰۰",
  mobileTel: "+989120000000",
  instagramHandle: "@shahrefarsh.torkashvand",
  instagramUrl: "https://instagram.com/",

  address: "ملایر ، خیابان سعدی",
  addressNote: "پارکینگ اختصاصی رایگان برای مشتریان نمایشگاه",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("ملایر خیابان سعدی"),
  hours: [
    { label: "شنبه تا چهارشنبه", value: "۱۰:۰۰ تا ۱۳:۳۰ و ۱۶:۳۰ تا ۲۱:۳۰" },
    { label: "پنج‌شنبه", value: "۱۰:۰۰ تا ۲۲:۰۰ (یکسره)" },
    { label: "جمعه‌ها", value: "۱۷:۰۰ تا ۲۱:۰۰" },
  ],
  showroomImage: {
    src: `${IMG}/showroom-interior.jpg`,
    alt: "فضای داخلی نمایشگاه شهر فرش ترکاشوند",
    aspect: "16:9",
  } satisfies RugImageSlot,

  instagramBannerTitle: "جدیدترین طرح‌ها را در اینستاگرام ببینید",
  instagramBannerSubtext:
    "ویدیوی واقعی فرش‌ها زیر نور روز، طرح‌های تازه‌رسیده و تخفیف‌های ویژه هر هفته در پیج رسمی شهر فرش ترکاشوند.",
  instagramCtaLabel: "دنبال کردن پیج",

  footerAbout:
    "شهر فرش ترکاشوند؛ بیش از پانزده سال همراهی با خانواده‌های ایرانی در انتخاب فرشی که سال‌ها زیبایی و گرما را به خانه می‌آورد. کیفیت اصیل، قیمت منصفانه و مشاوره صادقانه، اصول همیشگی ماست.",
  copyright: "© ۱۴۰۵ — تمامی حقوق برای شهر فرش ترکاشوند محفوظ است.",
} as const;

/* -------------------------------------------------------------------------- */
/*                               Trust stats bar                              */
/* -------------------------------------------------------------------------- */

export const RUG_STATS: RugStat[] = [
  { id: "designs", value: "+۵۰۰", label: "طرح متنوع" },
  { id: "years", value: "+۱۵", label: "سال سابقه" },
  { id: "customers", value: "+۳,۰۰۰", label: "مشتری راضی" },
];

/* -------------------------------------------------------------------------- */
/*                               Why choose us                                */
/* -------------------------------------------------------------------------- */

export const RUG_WHY_TITLE = "چرا شهر فرش ترکاشوند؟";
export const RUG_WHY_SUBTITLE =
  "خرید فرش، انتخابی برای سال‌هاست؛ ما کنار شما هستیم تا با خیال آسوده بهترین را انتخاب کنید.";

export const RUG_VALUE_PROPS: RugValueProp[] = [
  {
    id: "best-price",
    icon: "price",
    title: "تضمین بهترین قیمت",
    description: "عرضه مستقیم از کارخانه؛ اگر ارزان‌تر دیدید، مابه‌التفاوت را برمی‌گردانیم.",
  },
  {
    id: "authenticity",
    icon: "quality",
    title: "ضمانت اصالت و کیفیت",
    description: "شناسنامه و برچسب اصالت برای تمام فرش‌ها، همراه با ضمانت‌نامه معتبر.",
  },
  {
    id: "design-advice",
    icon: "design",
    title: "مشاوره تخصصی چیدمان",
    description: "انتخاب رنگ، طرح و ابعاد متناسب با دکوراسیون منزل، حضوری یا در واتساپ.",
  },
  {
    id: "delivery",
    icon: "delivery",
    title: "ارسال مطمئن و سریع",
    description: "بسته‌بندی ایمن و ارسال به سراسر ایران؛ تحویل رایگان در سطح شهر.",
  },
];

/* -------------------------------------------------------------------------- */
/*                            Categories & products                           */
/* -------------------------------------------------------------------------- */

export const RUG_CATEGORIES: RugCategory[] = [
  {
    id: "classic",
    label: "فرش کلاسیک",
    shortLabel: "کلاسیک",
    description: "نقشه‌های اصیل ایرانی با ترنج، لچک و افشان",
  },
  {
    id: "modern-vintage",
    label: "فرش مدرن و وینتیج",
    shortLabel: "مدرن و وینتیج",
    description: "رنگ‌های آرام و نقوش رنگ‌رفته برای خانه‌های امروزی",
  },
  {
    id: "neoclassic-silk",
    label: "فرش نئوکلاسیک و ابریشم‌گونه",
    shortLabel: "نئوکلاسیک و ابریشم‌گونه",
    description: "درخشش ابریشم‌گونه با گل‌های برجسته و ظریف",
  },
];

export const RUG_SHAANEH_FILTERS: { id: RugShaanehFilter; label: string }[] = [
  { id: "all", label: "همه شانه" },
  { id: 700, label: "۷۰۰ شانه" },
  { id: 1200, label: "۱۲۰۰ شانه" },
  { id: 1500, label: "۱۵۰۰ شانه" },
];

export const RUG_PRODUCTS: RugProduct[] = [
  // ----------------------------- فرش کلاسیک -----------------------------
  {
    id: "classic-shah-abbasi",
    title: "افشان شاه‌عباسی لاکی",
    category: "classic",
    shaaneh: "۱۲۰۰ شانه",
    shaanehValue: 1200,
    sizes: "۶، ۹ و ۱۲ متری",
    colorway: "لاکی و سرمه‌ای",
    price: "۲۴٬۸۰۰٬۰۰۰ تومان",
    priceFrom: true,
    badge: "پرفروش",
    description: "گل‌های شاه‌عباسی بر زمینه لاکی گرم؛ انتخاب همیشگی پذیرایی‌های رسمی.",
    image: { src: `${IMG}/rug-classic-1.jpg`, alt: "فرش افشان شاه‌عباسی لاکی", aspect: "3:4" },
  },
  {
    id: "classic-kashan-toranj",
    title: "ترنج طلایی کاشان",
    category: "classic",
    shaaneh: "۱۵۰۰ شانه",
    shaanehValue: 1500,
    sizes: "۹ و ۱۲ متری",
    colorway: "کرم و طلایی",
    price: "استعلام قیمت",
    priceFrom: false,
    badge: "تضمین قیمت",
    description: "ترنج مرکزی باشکوه با حاشیه پهن؛ بافت فوق‌متراکم و براقیت ماندگار.",
    image: { src: `${IMG}/rug-classic-2.jpg`, alt: "فرش ترنج طلایی کاشان", aspect: "3:4" },
  },
  {
    id: "classic-heriz-tabriz",
    title: "هریس تبریز سرمه‌ای",
    category: "classic",
    shaaneh: "۷۰۰ شانه",
    shaanehValue: 700,
    sizes: "۶ و ۹ متری",
    colorway: "سرمه‌ای و آجری",
    price: "۹٬۸۰۰٬۰۰۰ تومان",
    priceFrom: true,
    badge: "جدید",
    description: "نقش هندسی هریس با رنگ‌بندی عمیق؛ مقاوم و ایده‌آل برای استفاده روزمره.",
    image: { src: `${IMG}/rug-classic-3.jpg`, alt: "فرش هریس تبریز سرمه‌ای", aspect: "3:4" },
  },

  // -------------------------- فرش مدرن و وینتیج --------------------------
  {
    id: "vintage-antique-rose",
    title: "وینتیج آنتیک رزگلد",
    category: "modern-vintage",
    shaaneh: "۱۲۰۰ شانه",
    shaanehValue: 1200,
    sizes: "۶، ۹ و ۱۲ متری",
    colorway: "طوسی و رزگلد",
    price: "۲۱٬۴۰۰٬۰۰۰ تومان",
    priceFrom: true,
    badge: "جدید",
    description: "نقش کلاسیک با پرداخت رنگ‌رفته وینتیج؛ هماهنگ با مبلمان مینیمال.",
    image: { src: `${IMG}/rug-modern-1.jpg`, alt: "فرش وینتیج آنتیک رزگلد", aspect: "3:4" },
  },
  {
    id: "modern-artemis",
    title: "مدرن هندسی آرتمیس",
    category: "modern-vintage",
    shaaneh: "۷۰۰ شانه",
    shaanehValue: 700,
    sizes: "۱.۵، ۶ و ۹ متری",
    colorway: "کرم و ذغالی",
    price: "۸٬۹۰۰٬۰۰۰ تومان",
    priceFrom: true,
    badge: "پرفروش",
    description: "خطوط هندسی ساده و رنگ‌های خنثی؛ مناسب نشیمن، اتاق کار و فضاهای مدرن.",
    image: { src: `${IMG}/rug-modern-2.jpg`, alt: "فرش مدرن هندسی آرتمیس", aspect: "3:4" },
  },
  {
    id: "vintage-lajevardi",
    title: "وینتیج پتینه لاجوردی",
    category: "modern-vintage",
    shaaneh: "۱۵۰۰ شانه",
    shaanehValue: 1500,
    sizes: "۹ و ۱۲ متری",
    colorway: "لاجوردی و استخوانی",
    price: "استعلام قیمت",
    priceFrom: false,
    badge: "تضمین قیمت",
    description: "آبی لاجوردی با جلوه پتینه‌ای کهنه‌نما؛ امضای سالن‌های لوکس امروزی.",
    image: { src: `${IMG}/rug-modern-3.jpg`, alt: "فرش وینتیج پتینه لاجوردی", aspect: "3:4" },
  },

  // -------------------- فرش نئوکلاسیک و ابریشم‌گونه --------------------
  {
    id: "neoclassic-mahrokh",
    title: "نئوکلاسیک ماهرخ",
    category: "neoclassic-silk",
    shaaneh: "۱۵۰۰ شانه",
    shaanehValue: 1500,
    sizes: "۶، ۹ و ۱۲ متری",
    colorway: "شیری و طلایی",
    price: "۳۲٬۶۰۰٬۰۰۰ تومان",
    priceFrom: true,
    badge: "پرفروش",
    description: "گل‌های درشت برجسته با نخ ابریشم‌گونه؛ درخششی لطیف زیر نور طبیعی.",
    image: { src: `${IMG}/rug-neoclassic-1.jpg`, alt: "فرش نئوکلاسیک ماهرخ", aspect: "3:4" },
  },
  {
    id: "silk-afra",
    title: "ابریشم‌گونه گل‌برجسته افرا",
    category: "neoclassic-silk",
    shaaneh: "۱۲۰۰ شانه",
    shaanehValue: 1200,
    sizes: "۹ و ۱۲ متری",
    colorway: "صدفی و زیتونی",
    price: "استعلام قیمت",
    priceFrom: false,
    badge: "جدید",
    description: "برجسته‌کاری سه‌بعدی گل‌ها با پرز نرم؛ حسی مخملی زیر پا.",
    image: { src: `${IMG}/rug-neoclassic-2.jpg`, alt: "فرش ابریشم‌گونه گل‌برجسته افرا", aspect: "3:4" },
  },
  {
    id: "neoclassic-sheyda",
    title: "نئوکلاسیک شیدا",
    category: "neoclassic-silk",
    shaaneh: "۷۰۰ شانه",
    shaanehValue: 700,
    sizes: "۶ و ۹ متری",
    colorway: "فیلی و کرم",
    price: "۱۱٬۲۰۰٬۰۰۰ تومان",
    priceFrom: true,
    badge: "تضمین قیمت",
    description: "ترکیب آرام فیلی و کرم با نقوش ظریف؛ شیک، سبک و اقتصادی.",
    image: { src: `${IMG}/rug-neoclassic-3.jpg`, alt: "فرش نئوکلاسیک شیدا", aspect: "3:4" },
  },
];

/* -------------------------------------------------------------------------- */
/*                              Commercial banners                            */
/* -------------------------------------------------------------------------- */

export const RUG_TWIN_PROMOS: RugTwinPromo[] = [
  {
    id: "promo-warranty",
    variant: "burgundy",
    kicker: "خرید با خیال آسوده",
    headline: "قیمت درب کارخانه، بدون واسطه",
    points: ["ضمانت معتبر", "قیمت درب کارخانه", "مشاوره تخصصی چیدمان"],
    description: "فرش را مستقیم از تولیدکننده و با ضمانت‌نامه رسمی تحویل بگیرید.",
    ctaLabel: "استعلام قیمت روز",
    whatsappMessage:
      "سلام، وقت بخیر. مایلم درباره قیمت درب کارخانه و ضمانت فرش‌های شهر فرش ترکاشوند اطلاعات بگیرم.",
    image: { src: `${IMG}/promo-burgundy.jpg`, alt: "فرش لاکی کلاسیک", aspect: "4:3" },
  },
  {
    id: "promo-variety",
    variant: "emerald",
    kicker: "کلکسیونی بی‌همتا",
    headline: "از کلاسیک تا وینتیج، همه در یک جا",
    points: ["تنوع بی‌نظیر طرح‌ها", "خرید حضوری و غیرحضوری", "ارسال سریع"],
    description: "تصاویر و ویدیوی واقعی فرش را در واتساپ ببینید و از خانه سفارش دهید.",
    ctaLabel: "دریافت کاتالوگ در واتساپ",
    whatsappMessage:
      "سلام، وقت بخیر. لطفاً کاتالوگ طرح‌های جدید شهر فرش ترکاشوند را برایم ارسال کنید.",
    image: { src: `${IMG}/promo-emerald.jpg`, alt: "فرش وینتیج سبز زمردی", aspect: "4:3" },
  },
];

export const RUG_SPOTLIGHT: RugSpotlight = {
  kicker: "کلکسیون ویژه نمایشگاه",
  headline: "فرش در ابعاد دلخواه شما",
  lines: [
    "بافت سفارشی برای پذیرایی‌های بزرگ، راهروها و فضاهای خاص.",
    "کلکسیون محدود نمایشگاهی را از نزدیک لمس کنید.",
  ],
  ctaLabel: "سفارش ابعاد خاص",
  whatsappMessage:
    "سلام، وقت بخیر. برای سفارش فرش در ابعاد خاص و دیدن کلکسیون ویژه نمایشگاه راهنمایی می‌خواستم.",
  image: { src: `${IMG}/spotlight-collection.jpg`, alt: "کلکسیون ویژه فرش نمایشگاه", aspect: "16:10" },
};

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

export function getRugCategoryLabel(id: RugCategoryId): string {
  return RUG_CATEGORIES.find((c) => c.id === id)?.label ?? "";
}

export function toPersianDigits(value: string | number): string {
  const digits = "۰۱۲۳۴۵۶۷۸۹";
  return String(value).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

export function buildRugWhatsAppUrl(message: string): string {
  return `https://wa.me/${RUG_STORE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildRugProductWhatsAppUrl(product: RugProduct): string {
  const message = [
    "سلام، وقت بخیر 🌿",
    `لطفاً قیمت و موجودی فرش «${product.title}» را اعلام بفرمایید.`,
    `• تراکم: ${product.shaaneh}`,
    `• دسته‌بندی: ${getRugCategoryLabel(product.category)}`,
    `• ابعاد موجود: ${product.sizes}`,
  ].join("\n");
  return buildRugWhatsAppUrl(message);
}

export const RUG_GENERAL_WHATSAPP_MESSAGE =
  "سلام، وقت بخیر. برای انتخاب و خرید فرش از شهر فرش ترکاشوند مشاوره می‌خواستم.";
