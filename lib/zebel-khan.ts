export type ZebelCategoryId =
  | "all"
  | "stationery"
  | "travel-mug"
  | "backpack"
  | "action-figure"
  | "pinterest-decor";

export type ZebelBadgeType = "جدید" | "پرطرفدار" | "پینترستی" | "مناسب هدیه";

export interface ZebelCategory {
  id: ZebelCategoryId;
  pillLabel: string;
  fullTitle: string;
  accentColor: string;
}

export interface ZebelProduct {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ZebelCategoryId, "all">;
  categoryLabel: string;
  /** Numeric price in Toman, or null to show "استعلام قیمت" */
  price: number | null;
  badge?: ZebelBadgeType;
  imageSrc: string;
  frameTint: string;
}

export interface BalloonGalleryItem {
  id: string;
  title: string;
  tag: string;
  imageSrc: string;
}

export interface ZebelSpotlightBanner {
  id: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  targetCategory: Exclude<ZebelCategoryId, "all">;
  imageSrc: string;
  imageAlt: string;
  /** Desktop image placement in RTL layout; mobile always stacks photo on top */
  desktopImageSide: "left" | "right";
  outerFrameBg: string;
  panelBg: string;
  textColor: string;
  subtextColor: string;
  kickerBg: string;
  kickerText: string;
  ctaBg: string;
  ctaText: string;
}

export interface BalloonPackage {
  id: string;
  title: string;
  subtitle: string;
  priceHint: string;
  badgeText: string;
  accentBg: string;
  accentBorder: string;
  buttonBg: string;
  features: string[];
  whatsappMessage: string;
}

export interface ZebelBranch {
  id: string;
  name: string;
  badge: string;
  address: string;
  hours: string;
  phoneDisplay: string;
  phoneTel: string;
  mapUrl: string;
  accentColor: string;
  cardTint: string;
}

export const ZEBEL_STORE_INFO = {
  name: "زبل خان",
  englishTag: "ZEBEL KHAN",
  city: "ملایر",
  tagline: "پاتوق لوازم تحریر فانتزی، تراول ماگ، کوله‌پشتی و اکسسوری‌های پینترستی",
  topAnnouncement:
    "کالکشن جدید تراول ماگ‌های پاستلی و لوازم تحریر فانتزی رسید ✨ ارسال فوری در ملایر",
  heroHeadlineTop: "دنیای رنگی و پینترستی",
  heroHeadlineMain: "زبل خان؛ هر چی که حالتو خوب می‌کنه!",
  heroSubtext:
    "از لوازم تحریر فانتزی، تراول ماگ‌های ترندی و کوله‌پشتی‌های استایلیش تا اکشن‌فیگور، دکوری‌های پینترستی و اجرای بادکنک‌آرایی تولد و مراسم در ملایر.",
  heroPrimaryCta: "مشاهده محصولات",
  heroSecondaryCta: "رزرو بادکنک‌آرایی",
  marqueeItems: [
    "لوازم تحریر فانتزی",
    "تراول ماگ و فلاسک پاستلی",
    "کوله‌پشتی و کیف ترندی",
    "اکشن فیگور کلکسیونی",
    "اکسسوری و دکوری پینترستی",
    "بادکنک‌آرایی تولد و مراسم‌ها",
  ],
  whatsappDigits: "989180000000",
  phoneDisplay: "۰۹۱۸-۰۰۰-۰۰۰۰",
  phoneTel: "+989180000000",
  instagramHandle: "@zebelkhan.shop",
  instagramUrl: "https://instagram.com/",
  instagramBannerTitle: "جدیدترین کارها رو در اینستاگرام ببینید",
  instagramBannerSubtext:
    "آنباکسینگ بار جدید، استوری موجودی روزانه شعبه‌ها و نمونه‌کارهای بادکنک‌آرایی تولد هر روز در پیج زبل خان!",
  instagramCtaLabel: "مشاهده پیج اینستاگرام",
  workingHoursTitle: "ساعات کاری شعبه‌های زبل خان",
  workingHoursMorning: "شنبه تا پنج‌شنبه: صبح‌ها ۰۹:۳۰ تا ۱۳:۳۰",
  workingHoursEvening: "عصرها ۱۶:۰۰ تا ۲۱:۳۰ (جمعه‌ها ۱۷:۰۰ تا ۲۱:۰۰)",
  workingHoursNote: "امکان هماهنگی تلفنی و سفارش سریع در واتساپ در تمام ساعات روز",
} as const;

export const ZEBEL_CATEGORIES: ZebelCategory[] = [
  {
    id: "all",
    pillLabel: "همه",
    fullTitle: "همه محصولات",
    accentColor: "#7E84D6",
  },
  {
    id: "stationery",
    pillLabel: "لوازم تحریر",
    fullTitle: "لوازم تحریر فانتزی",
    accentColor: "#F283B2",
  },
  {
    id: "travel-mug",
    pillLabel: "تراول ماگ",
    fullTitle: "تراول ماگ و فلاسک",
    accentColor: "#6CC6B6",
  },
  {
    id: "backpack",
    pillLabel: "کوله‌پشتی",
    fullTitle: "کوله‌پشتی و کیف",
    accentColor: "#7E84D6",
  },
  {
    id: "action-figure",
    pillLabel: "اکشن فیگور",
    fullTitle: "اکشن فیگور",
    accentColor: "#9AC847",
  },
  {
    id: "pinterest-decor",
    pillLabel: "پینترستی و دکوری",
    fullTitle: "پینترستی و دکوری",
    accentColor: "#F283B2",
  },
];

export const ZEBEL_PRODUCTS: ZebelProduct[] = [
  // 1. Stationery (لوازم تحریر فانتزی)
  {
    id: "macaron-highlighter-set",
    title: "پک ۶ عددی هایلایتر ماکارونی رنگ پاستلی",
    subtitle: "نوک ماژیکی نرم بدون پس‌دادن جوهر، مناسب جزوه‌نویسی و پلنر",
    category: "stationery",
    categoryLabel: "لوازم تحریر فانتزی",
    price: 185_000,
    badge: "پرطرفدار",
    imageSrc: "/demo/zebel-khan/stationery-2.jpg",
    frameTint: "#E9F8F5",
  },
  {
    id: "pastel-mint-notebook-set",
    title: "ست دفترچه یادداشت، مداد و گیره کاغذ پاستلی مینیمال",
    subtitle: "کاغذ تحریر ۹۰ گرم با طراحی مینیمال و رنگ‌بندی نعنایی ملایم",
    category: "stationery",
    categoryLabel: "لوازم تحریر فانتزی",
    price: 245_000,
    badge: "پینترستی",
    imageSrc: "/demo/zebel-khan/stationery-1.jpg",
    frameTint: "#FDE7F1",
  },
  {
    id: "gel-pen-organizer-pack",
    title: "ست خودکار و روان‌نویس رنگی به همراه جامدادی رومیزی",
    subtitle: "نوشتار فوق‌العاده روان ۰.۵ میلی‌متری مناسب میز تحریر و مطالعه",
    category: "stationery",
    categoryLabel: "لوازم تحریر فانتزی",
    price: 198_000,
    badge: "جدید",
    imageSrc: "/demo/zebel-khan/stationery-3.jpg",
    frameTint: "#EEF0FD",
  },

  // 2. Travel Mugs & Tumblers (تراول ماگ و فلاسک)
  {
    id: "stanley-pastel-tumbler",
    title: "تراول ماگ استنلی نی‌دار دسته‌دار ۱.۲ لیتری پاستلی",
    subtitle: "استیل دوجداره حفظ دما تا ۱۲ ساعت سرد و ۸ ساعت گرم",
    category: "travel-mug",
    categoryLabel: "تراول ماگ و فلاسک",
    price: 890_000,
    badge: "پرطرفدار",
    imageSrc: "/demo/zebel-khan/mug-1.jpg",
    frameTint: "#E7F7F3",
  },
  {
    id: "ceramic-lined-coffee-mug",
    title: "تراول ماگ قهوه قفل‌دار مینیمال ۳۸۰ میلی‌لیتر",
    subtitle: "کاملاً ضدنشت، مناسب کیف و خودرو با بدنه مات مخملی",
    category: "travel-mug",
    categoryLabel: "تراول ماگ و فلاسک",
    price: 540_000,
    badge: "مناسب هدیه",
    imageSrc: "/demo/zebel-khan/mug-2.jpg",
    frameTint: "#FDE8F2",
  },
  {
    id: "pastel-vacuum-flask",
    title: "فلاسک و ماگ سفری بنددار پینترستی دوحالته",
    subtitle: "دارای نی سیلیکونی و درپوش مستقیم نوشیدنی در رنگ‌بندی ملایم",
    category: "travel-mug",
    categoryLabel: "تراول ماگ و فلاسک",
    price: null,
    badge: "جدید",
    imageSrc: "/demo/zebel-khan/mug-3.jpg",
    frameTint: "#EDF0FC",
  },

  // 3. Backpacks (کوله‌پشتی و کیف)
  {
    id: "pastel-everyday-backpack",
    title: "کوله‌پشتی روزمره و دانشگاهی ضدآب مدل پاستل",
    subtitle: "محفظه ضربه‌گیر لپ‌تاپ، جیب قمقمه و بند طبی اسفنجی",
    category: "backpack",
    categoryLabel: "کوله‌پشتی و کیف",
    price: 1_190_000,
    badge: "پرطرفدار",
    imageSrc: "/demo/zebel-khan/backpack-1.jpg",
    frameTint: "#EEF0FD",
  },
  {
    id: "korean-minimal-backpack",
    title: "کوله‌پشتی فانتزی استایل کره‌ای چندجیبه به همراه آویز",
    subtitle: "پارچه کتان برزنتی قابل شست‌وشو با ظرفیت بالا و وزن سبک",
    category: "backpack",
    categoryLabel: "کوله‌پشتی و کیف",
    price: 980_000,
    badge: "پینترستی",
    imageSrc: "/demo/zebel-khan/backpack-2.jpg",
    frameTint: "#FDE7F1",
  },
  {
    id: "casual-pastel-tote-pack",
    title: "کیف و کوله مینی کژوال دوکاره رنگ‌بندی ترندی",
    subtitle: "مناسب استایل روزمره، کافه و گردش با یراق‌آلات باکیفیت",
    category: "backpack",
    categoryLabel: "کوله‌پشتی و کیف",
    price: null,
    badge: "جدید",
    imageSrc: "/demo/zebel-khan/backpack-3.jpg",
    frameTint: "#E8F8F4",
  },

  // 4. Action Figures (اکشن فیگور)
  {
    id: "anime-collectible-figure",
    title: "اکشن فیگور کلکسیونی انیمه با استند نمایشی",
    subtitle: "جزئیات رنگ‌آمیزی دقیق PVC با جعبه اورجینال مخصوص دکور میز",
    category: "action-figure",
    categoryLabel: "اکشن فیگور",
    price: 760_000,
    badge: "پرطرفدار",
    imageSrc: "/demo/zebel-khan/figure-1.jpg",
    frameTint: "#EEF0FD",
  },
  {
    id: "pop-vinyl-hero-figure",
    title: "فیگور وینیل پاپ‌کالچر و کاراکتر سینمایی کلکسیونی",
    subtitle: "سایز استاندارد رومیزی، انتخاب عالی برای گیمرها و کلکسیونرها",
    category: "action-figure",
    categoryLabel: "اکشن فیگور",
    price: 590_000,
    badge: "مناسب هدیه",
    imageSrc: "/demo/zebel-khan/figure-2.jpg",
    frameTint: "#F4F8E6",
  },
  {
    id: "desk-chibi-figure-series",
    title: "اکشن فیگور فانتزی سری بلایندباکس رومیزی",
    subtitle: "طراحی خاص و کمیاب مناسب ست‌کردن کنار مانیتور و شلف کتاب",
    category: "action-figure",
    categoryLabel: "اکشن فیگور",
    price: null,
    badge: "جدید",
    imageSrc: "/demo/zebel-khan/figure-3.jpg",
    frameTint: "#FDE8F1",
  },

  // 5. Pinterest-style Aesthetic & Desk Decor (پینترستی و دکوری)
  {
    id: "ceramic-tulip-desk-organizer",
    title: "جاخودکاری سرامیکی لاله‌ای به همراه آینه موج‌دار پینترستی",
    subtitle: "ست دکوری ترند پینترست برای مرتب‌سازی میز آرایش و مطالعه",
    category: "pinterest-decor",
    categoryLabel: "پینترستی و دکوری",
    price: 440_000,
    badge: "پینترستی",
    imageSrc: "/demo/zebel-khan/decor-2.jpg",
    frameTint: "#E8F7F4",
  },
  {
    id: "sunset-ambient-night-light",
    title: "چراغ خواب مکعبی مات و ساعت رومیزی فانتزی پاستلی",
    subtitle: "ترکیب دکور مدرن و نورپردازی ملایم؛ محبوب‌ترین گزینه کادویی",
    category: "pinterest-decor",
    categoryLabel: "پینترستی و دکوری",
    price: 560_000,
    badge: "مناسب هدیه",
    imageSrc: "/demo/zebel-khan/decor-3.jpg",
    frameTint: "#EEF0FD",
  },
  {
    id: "warm-study-desk-lamp",
    title: "آباژور و چراغ مطالعه رومیزی نور گرم دکوراتیو",
    subtitle: "نور گرم و آرامش‌بخش مناسب میز مطالعه، کتاب‌خوانی و دکور اتاق",
    category: "pinterest-decor",
    categoryLabel: "پینترستی و دکوری",
    price: 520_000,
    badge: "جدید",
    imageSrc: "/demo/zebel-khan/decor-1.jpg",
    frameTint: "#FDE7F0",
  },
];

export const ZEBEL_SPOTLIGHTS: ZebelSpotlightBanner[] = [
  {
    id: "spotlight-travel-mugs",
    kicker: "پرفروش‌ترین‌ها",
    headline: "تراول ماگ‌های پاستلی همیشه همراهت",
    description:
      "از ماگ‌های دوجداره تا مدل‌های نی‌دار پینترستی؛ نوشیدنی سرد و گرمت رو با استایل دلخواهت همه‌جا ببر.",
    ctaLabel: "مشاهده تراول ماگ‌ها",
    targetCategory: "travel-mug",
    imageSrc: "/demo/zebel-khan/mug-2.jpg",
    imageAlt: "تراول ماگ و ماگ پاستلی پینترستی فروشگاه زبل خان",
    desktopImageSide: "left",
    outerFrameBg: "#88D4C6",
    panelBg: "#7E85D8",
    textColor: "#FFFFFF",
    subtextColor: "#F3F4FF",
    kickerBg: "rgba(255, 255, 255, 0.2)",
    kickerText: "#FFFFFF",
    ctaBg: "#FFFFFF",
    ctaText: "#2E2A5A",
  },
  {
    id: "spotlight-stationery-backpacks",
    kicker: "کالکشن پینترستی",
    headline: "کوله‌پشتی و تحریر فانتزی استایلیش",
    description:
      "ترکیب کوله‌های ترندی کره‌ای و لوازم تحریر پاستلی، برای روزهایی که پرانرژی‌تر و رنگی‌تر شروع می‌شن.",
    ctaLabel: "مشاهده کوله‌پشتی‌ها",
    targetCategory: "backpack",
    imageSrc: "/demo/zebel-khan/backpack-2.jpg",
    imageAlt: "کوله‌پشتی فانتزی و لوازم تحریر پاستلی زبل خان",
    desktopImageSide: "right",
    outerFrameBg: "#F6A8CA",
    panelBg: "#FFE4B8",
    textColor: "#2B2752",
    subtextColor: "#4A4472",
    kickerBg: "#FFFFFF",
    kickerText: "#D84B87",
    ctaBg: "#2B2752",
    ctaText: "#FFFFFF",
  },
];

export const BALLOON_SECTION_INFO = {
  eyebrow: "خدمات ویژه جشن و مراسم زبل خان",
  title: "بادکنک‌آرایی تولد و مراسم‌ها با استایل پینترستی",
  description:
    "اجرای تخصصی طاق بادکنک، بک‌گراند تولد، تعیین جنسیت، افتتاحیه و جشن‌های خانگی در ملایر با بادکنک‌های لاتکس و کروم درجه یک و ترکیب رنگ دلخواه شما.",
} as const;

export const BALLOON_GALLERY: BalloonGalleryItem[] = [
  {
    id: "balloon-pastel-arch-setup",
    title: "طاق بادکنک پاستلی و بوبو به همراه میز کیک تولد",
    tag: "ترند پینترستی",
    imageSrc: "/demo/zebel-khan/balloon-1.jpg",
  },
  {
    id: "balloon-organic-garland",
    title: "ریسه و آرک ارگانیک بادکنک پاستلی و کروم طلایی",
    tag: "مناسب عکاسی",
    imageSrc: "/demo/zebel-khan/balloon-2.jpg",
  },
  {
    id: "balloon-modern-backdrop",
    title: "بک‌گراند مدرن تولد با استند کیک و طاق بادکنک",
    tag: "اجرای در محل",
    imageSrc: "/demo/zebel-khan/balloon-3.jpg",
  },
];

export const BALLOON_PACKAGES: BalloonPackage[] = [
  {
    id: "eco-package",
    title: "پکیج اقتصادی",
    subtitle: "مناسب جشن‌های صمیمی و دورهمی خانگی",
    priceHint: "اقتصادی و سریع",
    badgeText: "تحویل و نصب سریع",
    accentBg: "#E9F8F5",
    accentBorder: "#7ECEBF",
    buttonBg: "#4FB3A2",
    features: [
      "ریسه بادکنک‌آرایی ۲ متری با ترکیب رنگ دلخواه",
      "بادکنک عدد فویلی سن یا حروف هپی‌برث‌دی",
      "مناسب نصب در منزل، کافه و فضای کوچک",
    ],
    whatsappMessage:
      "سلام زبل خان! برای «پکیج اقتصادی بادکنک‌آرایی» می‌خواستم تاریخ خالی و قیمت رو استعلام بگیرم.",
  },
  {
    id: "vip-birthday-package",
    title: "پکیج ویژه تولد",
    subtitle: "محبوب‌ترین پکیج عکاسی و جشن تولد",
    priceHint: "پرفروش‌ترین انتخاب",
    badgeText: "پیشنهاد ویژه زبل خان",
    accentBg: "#FDE6F0",
    accentBorder: "#F383B2",
    buttonBg: "#E7619A",
    features: [
      "بک‌گراند دایره یا آرک به همراه استند کیک",
      "طاق کامل بادکنک‌های پاستلی، کروم و بوبو شفاف",
      "نصب و جمع‌آوری کامل توسط تیم زبل خان در ملایر",
    ],
    whatsappMessage:
      "سلام زبل خان! برای «پکیج ویژه تولد بادکنک‌آرایی» می‌خواستم تاریخ خالی و قیمت رو استعلام بگیرم.",
  },
  {
    id: "custom-theme-package",
    title: "طراحی اختصاصی تم",
    subtitle: "اجرای دقیق از روی عکس پینترستی دلخواه شما",
    priceHint: "طراحی سفارشی",
    badgeText: "کاملاً شخصی‌سازی‌شده",
    accentBg: "#EDF0FD",
    accentBorder: "#8B91DC",
    buttonBg: "#6F76CA",
    features: [
      "طراحی پالت رنگی و دکور مطابق عکس ارسالی شما",
      "امکان افزودن نئون، استند شخصیت، گل و میز کندی‌بار",
      "مناسب تولدهای خاص، نامزدی، تعیین جنسیت و افتتاحیه",
    ],
    whatsappMessage:
      "سلام زبل خان! برای «طراحی اختصاصی تم بادکنک‌آرایی» می‌خواستم مشاوره، تاریخ و قیمت رو استعلام بگیرم.",
  },
];

export const ZEBEL_BRANCHES: ZebelBranch[] = [
  {
    id: "branch-1",
    name: "شعبه ۱ زبل خان",
    badge: "شعبه خیابان سعدی",
    address: "ملایر، خیابان سعدی، روبروی پارکینگ راستان",
    hours: "همه‌روزه ۰۹:۳۰ تا ۱۳:۳۰ و ۱۶:۰۰ تا ۲۱:۳۰",
    phoneDisplay: "۰۹۱۸-۰۰۰-۰۰۰۰",
    phoneTel: "+989180000000",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("ملایر خیابان سعدی روبروی پارکینگ راستان"),
    accentColor: "#E7619A",
    cardTint: "#FDE9F2",
  },
  {
    id: "branch-2",
    name: "شعبه ۲ زبل خان",
    badge: "شعبه میدان جهاد",
    address: "ملایر، ابتدای میدان جهاد، نبش همسایه خوب",
    hours: "همه‌روزه ۰۹:۳۰ تا ۱۳:۳۰ و ۱۶:۰۰ تا ۲۱:۳۰",
    phoneDisplay: "۰۹۱۸-۰۰۰-۰۰۰۰",
    phoneTel: "+989180000000",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("ملایر ابتدای میدان جهاد نبش همسایه خوب"),
    accentColor: "#54B5A4",
    cardTint: "#E8F8F4",
  },
];

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatProductPrice(price: number | null): string {
  if (price === null) {
    return "استعلام قیمت";
  }
  const formatted = price.toLocaleString("en-US").replace(/,/g, "٬");
  return `${toPersianDigits(formatted)} تومان`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ZEBEL_STORE_INFO.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildProductWhatsAppUrl(productTitle: string): string {
  const message = `سلام زبل خان! موجودی و قیمت «${productTitle}» رو می‌خواستم استعلام بگیرم.`;
  return buildWhatsAppUrl(message);
}
