export interface FashionProduct {
  id: string;
  name: string;
  englishName: string;
  category: "clothing" | "bags-shoes" | "accessories";
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  tag?: string;
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  rating: number;
  reviewsCount: number;
  stockCount: number;
  description: string;
  material: string;
  details: string[];
  sizes: string[];
  colors: {
    name: string;
    hex: string;
  }[];
  image: string;
  secondaryImage: string;
}

export interface CartItem {
  product: FashionProduct;
  selectedSize: string;
  selectedColor: {
    name: string;
    hex: string;
  };
  quantity: number;
}

export type CategoryFilter = "all" | "clothing" | "bags-shoes" | "accessories";
export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export const FREE_SHIPPING_THRESHOLD = 3500000; // ۳,۵۰۰,۰۰۰ تومان

export function toPersianDigits(input: number | string): string {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(input).replace(/[0-9]/g, (w) => persianDigits[parseInt(w, 10)]);
}

export function formatToman(amount: number): string {
  const formattedNumber = amount.toLocaleString("en-US");
  return `${toPersianDigits(formattedNumber)} تومان`;
}

export const FASHION_CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "همه محصولات" },
  { id: "clothing", label: "پوشاک" },
  { id: "bags-shoes", label: "کیف و کفش" },
  { id: "accessories", label: "اکسسوری" },
];

export const FASHION_SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "featured", label: "پیشنهادی و پرفروش" },
  { id: "newest", label: "جدیدترین کالکشن" },
  { id: "price-asc", label: "قیمت: از کم به زیاد" },
  { id: "price-desc", label: "قیمت: از زیاد به کم" },
];

export const FASHION_PRODUCTS: FashionProduct[] = [
  {
    id: "ns-01",
    name: "کت تک پشمی اورسایز مینیمال",
    englishName: "Oversized Virgin Wool Blazer",
    category: "clothing",
    categoryLabel: "پوشاک",
    price: 4850000,
    oldPrice: 5400000,
    tag: "کالکشن جدید",
    featured: true,
    newArrival: true,
    rating: 4.9,
    reviewsCount: 38,
    stockCount: 6,
    description:
      "کت تک طراحی شده با الگوی ژاپنی معاصر و کات اورسایز. بافته شده از ۱۰۰٪ پشم ویرجین طبیعی با مقاومت بالا در برابر چروکیدگی و حفظ فرم ساختاری اندام.",
    material: "۱۰۰٪ پشم طبیعی ویرجین، آستر ابریشم توییل تنفس‌پذیر",
    details: [
      "دوخت صنعتی تمام مغزی با کوک‌های ظریف دست‌دوز در یقه",
      "شانه‌دار ساختاریافته الهام‌گرفته از زیبایی‌شناسی معماری مینیمال",
      "دو جیب فیلتابی لبه‌دار جلو و دو جیب مخفی داخلی",
      "دکمه‌های ساخته شده از شاخ طبیعی بوفالو با حکاکی لیزری",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "خاکستری ذغالی", hex: "#262626" },
      { name: "شتری گرم", hex: "#8F7255" },
      { name: "مشکی مات", hex: "#121212" },
    ],
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-02",
    name: "کیف دوشی چرم طبیعی کراس‌بادی",
    englishName: "Structured Minimal Crossbody Bag",
    category: "bags-shoes",
    categoryLabel: "کیف و کفش",
    price: 3290000,
    tag: "پرفروش‌ترین",
    featured: true,
    bestseller: true,
    rating: 5.0,
    reviewsCount: 64,
    stockCount: 4,
    description:
      "کیف دوشی هندسی ساخته شده از چرم تمام‌دانه دباغی شده گیاهی. با گذر زمان پاتینای فوق‌العاده‌ای به خود گرفته و هویت شخصی شما را بازتاب می‌دهد.",
    material: "۱۰۰٪ چرم طبیعی فول گرین ایتالیایی، یراق‌آلات برنجی مات",
    details: [
      "محفظه اصلی جادار سازگار با تبلت و نوت‌بوک تا ۱۰ اینچ",
      "بند دوشی قابل تنظیم با سگک سفارشی برس خورده",
      "جیب اختصاصی کارت و گوشی با بسته شدن آهنربایی نامرئی",
      "لبه‌دوزی موم‌اندود شده دستی مقاوم در برابر نفوذ رطوبت",
    ],
    sizes: ["تک‌سایز (M)"],
    colors: [
      { name: "مشکی نوآر", hex: "#171717" },
      { name: "قهوه‌ای اسپرسو", hex: "#3D2A1D" },
      { name: "شنی مات", hex: "#A39788" },
    ],
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-03",
    name: "عینک آفتابی استات دست‌ساز وینتیج",
    englishName: "Handcrafted Acetate Sunglasses",
    category: "accessories",
    categoryLabel: "اکسسوری",
    price: 1890000,
    oldPrice: 2200000,
    tag: "UV400 پولاریزه",
    newArrival: true,
    rating: 4.8,
    reviewsCount: 22,
    stockCount: 9,
    description:
      "فریم مجسمه‌وار تراش‌خورده از استات پنبه‌ای سلولزی بدون مشتقات نفتی. لنزهای ضدخش با بالاترین استاندارد حفاظت اشعه ماورای بنفش و دیدی بدون اعوجاج.",
    material: "استات ارگانیک ایتالیایی Mazzucchelli، لولای پنج‌پین آلمانی",
    details: [
      "لنز پلی‌کربنات فوق سبک با پوشش ۷ لایه آنتی رفلکس",
      "حفاظت کامل ۱۰۰٪ در برابر پرتوهای مضر UVA و UVB",
      "پدهای بینی یکپارچه ارگونومیک سازگار با فرم بینی شرقی",
      "همراه با هاردکیس چرم فشرده و دستمال میکروفیبر کتان",
    ],
    sizes: ["فری‌سایز استاندارد"],
    colors: [
      { name: "پلنگی هاوانا", hex: "#4A311D" },
      { name: "مشکی آبنوسی", hex: "#0F0F0F" },
      { name: "زیتونی دودی", hex: "#424A3D" },
    ],
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-04",
    name: "ساعت مچی کرونوگراف مینیمال باوهاوس",
    englishName: "Bauhaus Minimalist Chronograph",
    category: "accessories",
    categoryLabel: "اکسسوری",
    price: 3750000,
    tag: "موتور کوارتز ژاپنی",
    featured: true,
    rating: 4.9,
    reviewsCount: 45,
    stockCount: 5,
    description:
      "طراحی خلوص‌گرایانه مکتب باوهاوس با خلوص فرمی بالا. شیشه کریستال یاقوت کبود ضدخش و بدنه‌ای از جنس استیل زنگ‌نزن گرید ۳۱۶L پزشکی.",
    material: "استیل ۳۱۶L مات، کریستال یاقوت کبود، بند چرم گوساله ناپا",
    details: [
      "موتور کوارتز سوییسی رندوم با دقت فوق‌العاده بالا",
      "مقاومت در برابر آب تا عمق ۵۰ متر (5ATM)",
      "عقربه‌های با اندود سوپرلومینووا برای خوانایی در تاریکی مطلق",
      "سیستم تعویض سریع بند (Quick-Release) بدون نیاز به ابزار",
    ],
    sizes: ["قطر ۴۰ میلی‌متر"],
    colors: [
      { name: "سیلور برس‌خورده", hex: "#B8B8B8" },
      { name: "مشکی مات اوبسیدین", hex: "#1A1A1A" },
    ],
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-05",
    name: "پیراهن کتان ارگانیک یقه کوبایی بافت‌دار",
    englishName: "Textured Heavyweight Linen Shirt",
    category: "clothing",
    categoryLabel: "پوشاک",
    price: 2180000,
    tag: "تنفس‌پذیر و طبیعی",
    bestseller: true,
    rating: 4.7,
    reviewsCount: 29,
    stockCount: 8,
    description:
      "پیراهن کتان دست‌ریس با بافت ریزدانه و تنفس‌پذیری فوق‌العاده بالا برای استایل چهارفصل و لایه‌بندی در کنار کت‌های پاییزی نوآر.",
    material: "۱۰۰٪ الیاف طبیعی کتان شسته شده با سنگ پومیس (Stone-Washed)",
    details: [
      "یقه باز کوبایی (Camp Collar) به سبک استایل ساحلی معاصر",
      "دکمه‌های ارگانیک از جنس پوسته صدف طبیعی تراش‌خورده",
      "برش صاف پایین پیراهن مناسب استفاده روی شلوار یا داخل شلوار",
      "رنگرزی سرد گیاهی با ثبات رنگ بی‌نظیر پس از شست‌وشو",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "سفید آلاباستر", hex: "#EBE8E1" },
      { name: "سبز زیتونی خاکی", hex: "#4C5243" },
      { name: "مشکی زغالی", hex: "#1F1F1F" },
    ],
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-06",
    name: "کمربند چرم طبیعی با سگک برنجی ریخته‌گری",
    englishName: "Full-Grain Leather Belt with Solid Brass",
    category: "accessories",
    categoryLabel: "اکسسوری",
    price: 1420000,
    tag: "دست‌دوز گارانتی ۳ ساله",
    rating: 4.8,
    reviewsCount: 19,
    stockCount: 12,
    description:
      "کمربند چرمی ۳.۵ سانتی‌متری با ضخامت ۴ میلی‌متر ساخته شده از یک تکه چرم خام گاوی. سگک از جنس برنج توپر ریخته‌گری شده با روکش مات آنتیک.",
    material: "چرم گاوی با ضخامت بالا، سگک برنجی سنگین با پولیش دستی",
    details: [
      "بدون استفاده از لایه‌های میانی یا چرم مصنوعی چسبانده‌شده",
      "۷ سوراخ پانچ شده بیضی‌شکل برای تنظیم بهینه‌تر اندازه",
      "حکاکی ظریف نشان نوآر استودیو در لبه داخلی کمربند",
      "طراحی شده برای سال‌ها همراهی بدون تغییر فرم یا شکستگی",
    ],
    sizes: ["۹۰ سانتی‌متر", "۱۰۰ سانتی‌متر", "۱۱۰ سانتی‌متر"],
    colors: [
      { name: "قهوه‌ای توباکو", hex: "#4A2E1B" },
      { name: "مشکی زغالی مات", hex: "#151515" },
    ],
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-07",
    name: "شال دورو کشمیر هیمالیایی دست‌بافت",
    englishName: "Pure Reversible Cashmere Scarf",
    category: "accessories",
    categoryLabel: "اکسسوری",
    price: 2650000,
    oldPrice: 2950000,
    tag: "۱۰۰٪ کشمیر خالص",
    featured: true,
    newArrival: true,
    rating: 5.0,
    reviewsCount: 31,
    stockCount: 7,
    description:
      "شال بی‌نهایت لطیف و گرم بافته شده از کرک زیرین بزهای هیمالیایی. طراحی دورو با کنتراست ملایم برای ست‌پذیری آسان با هرگونه پالتو یا بارانی.",
    material: "۱۰۰٪ کشمیر درجه یک با گواهینامه پایدارسازی الیاف ارگانیک",
    details: [
      "ابعاد ۲۰۰ × ۷۰ سانتی‌متر با کاربرد چندگانه به عنوان شال و شنل",
      "ریشه‌های دست‌بافت کوتاه ۲ سانتی‌متری در دو انتها",
      "عایق حرارتی ۸ برابر گرم‌تر از پشم معمولی با وزنی پرمانند",
      "ضد حساسیت پوستی و بدون ایجاد پرز یا الکتریسیته ساکن",
    ],
    sizes: ["تک‌سایز (۲۰۰ × ۷۰)"],
    colors: [
      { name: "خاکستری و شیری", hex: "#4F4F4F" },
      { name: "سبز جنگلی و شتری", hex: "#2C392E" },
    ],
    image:
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ns-08",
    name: "کفش لوفر چرم طبیعی پنی با زیره چرمی",
    englishName: "Classic Hand-Finished Leather Loafers",
    category: "bags-shoes",
    categoryLabel: "کیف و کفش",
    price: 4490000,
    tag: "دوخت بلیک (Blake Stitched)",
    bestseller: true,
    rating: 4.9,
    reviewsCount: 52,
    stockCount: 3,
    description:
      "لوفر دست‌ساز کلاسیک ایتالیایی با ساختار انعطاف‌پذیر بلیک. کفی ارگونومیک با فوم ضربه‌گیر مموری و زیره چرم طبیعی با عاج ضدلغزش تزریق‌شده.",
    material: "چرم طبیعی گوساله فرانسوی جعبه‌ای (Box Calf)، کفی چرم نرم",
    details: [
      "پولیش دستی چندمرحله‌ای ایجادکننده عمق بصری در سطح چرم",
      "زیره چرم ضخیم طبیعی با تزریق قطعه لاستیکی در سینه پا",
      "فرم قالب استاندارد مناسب پنجه ایرانی بدون فشار به انگشتان",
      "مناسب برای استایل‌های نیمه‌رسمی، کژوال لوکس و میتینگ‌های کاری",
    ],
    sizes: ["۴۰", "۴۱", "۴۲", "۴۳", "۴۴"],
    colors: [
      { name: "مشکی براق پیانو", hex: "#111111" },
      { name: "قهوه‌ای ماهوگانی", hex: "#3A1F18" },
    ],
    image:
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80",
  },
];
