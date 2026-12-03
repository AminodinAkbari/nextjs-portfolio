export type JewelryCategoryFilter =
  | "all"
  | "gold-rings"
  | "silver-rings"
  | "gold-necklaces"
  | "silver-necklaces";

export type JewelryMetal = "gold" | "silver";
export type JewelryPieceType = "ring" | "necklace";
export type JewelrySortOption = "featured" | "price-asc" | "price-desc";

export interface JewelryProduct {
  id: string;
  name: string;
  englishSubtitle: string;
  category: Exclude<JewelryCategoryFilter, "all">;
  categoryLabel: string;
  pieceType: JewelryPieceType;
  metal: JewelryMetal;
  purityLabel: string;
  weightGrams: string;
  stoneSpec: string;
  price: number;
  hallmarkCode: string;
  featured?: boolean;
  description: string;
  craftsmanshipNotes: string[];
  packagingNote: string;
  sizeLabel: string;
  sizes: string[];
  image: string;
}

export interface JewelryCartItem {
  product: JewelryProduct;
  selectedSize: string;
  quantity: number;
}

export const INSURED_FREE_SHIPPING_THRESHOLD = 10000000; // ۱۰,۰۰۰,۰۰۰ تومان

export function toPersianDigits(input: number | string): string {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(input).replace(/[0-9]/g, (w) => persianDigits[parseInt(w, 10)]);
}

export function formatToman(amount: number): string {
  const formatted = amount.toLocaleString("en-US").replace(/,/g, "٬");
  return `${toPersianDigits(formatted)} تومان`;
}

export const JEWELRY_CATEGORIES: { id: JewelryCategoryFilter; label: string }[] = [
  { id: "all", label: "همه محصولات" },
  { id: "gold-rings", label: "انگشتر طلا" },
  { id: "silver-rings", label: "انگشتر نقره" },
  { id: "gold-necklaces", label: "گردنبند طلا" },
  { id: "silver-necklaces", label: "گردنبند نقره" },
];

export const HEADER_CATEGORIES: { id: JewelryCategoryFilter; label: string }[] = [
  { id: "all", label: "همه آثار" },
  { id: "gold-rings", label: "انگشتر طلا" },
  { id: "silver-rings", label: "انگشتر نقره" },
  { id: "gold-necklaces", label: "گردنبند طلا" },
  { id: "silver-necklaces", label: "گردنبند نقره" },
];

export const JEWELRY_SORT_OPTIONS: { id: JewelrySortOption; label: string }[] = [
  { id: "featured", label: "منتخب گالری" },
  { id: "price-asc", label: "قیمت: از کم به زیاد" },
  { id: "price-desc", label: "قیمت: از زیاد به کم" },
];

export const HERO_FEATURED_PIECE: JewelryProduct = {
  id: "zt-hero-01",
  name: "انگشتر تک‌نگین سولیتر آفرینش",
  englishSubtitle: "Afarin Solitaire 18K Crown Ring",
  category: "gold-rings",
  categoryLabel: "انگشتر طلا",
  pieceType: "ring",
  metal: "gold",
  purityLabel: "طلای ۱۸ عیار",
  weightGrams: "۴.۸ گرم",
  stoneSpec: "برلیان گرد تراش برلیانت ۱.۲ قیراط",
  price: 42800000,
  hallmarkCode: "ZT-750-AU01",
  featured: true,
  description:
    "شاهکار امضای خانه جواهر زرین‌تاج؛ رکاب دست‌ساز طلای ۱۸ عیار با پرداخت ساتن و چنگ‌های چهارپر مینیاتوری که درخشش حداکثری سنگ مرکزی را در هر زاویه بازتاب می‌دهد.",
  craftsmanshipNotes: [
    "ریخته‌گری و پرداخت دستی در آتلیه طلاسازی زرین‌تاج تهران",
    "دارای کد استاندارد ۷۵۰ حک‌شده در داخل رکاب و گواهی اصالت",
    "مخراج‌کاری میکروسکوپی با زاویه نورگیر باز برای درخشش بیشتر",
  ],
  packagingNote:
    "ارسال در جعبه مخمل ابسیدین اختصاصی همراه با دستمال پولیش و فاکتور رسمی ممهور",
  sizeLabel: "سایز انگشتر",
  sizes: ["۵۲", "۵۴", "۵۶", "۵۸"],
  image: "/demo/jewerly-store/hero-ring.webp",
};

export const JEWELRY_PRODUCTS: JewelryProduct[] = [
  {
    id: "zt-rg-01",
    name: "انگشتر پیچک برلیان مهرگان",
    englishSubtitle: "Mehregan Twisted Pave Band",
    category: "gold-rings",
    categoryLabel: "انگشتر طلا",
    pieceType: "ring",
    metal: "gold",
    purityLabel: "طلای ۱۸ عیار",
    weightGrams: "۳.۹ گرم",
    stoneSpec: "میکروپاوِه برلیان طبیعی پاک",
    price: 26400000,
    hallmarkCode: "ZT-750-RG12",
    featured: true,
    description:
      "طراحی بافت مارپیچ دو رشته طلای شامپاینی ۱۸ عیار، مرصع‌کاری شده با ردیف‌های هم‌تراز برلیان برای درخششی پیوسته و ظریف.",
    craftsmanshipNotes: [
      "بافت سه‌بعدی ارگونومیک بدون تیزی در سطح داخلی حلقه",
      "مخراج‌کاری ۳۶ نگین برلیان ریزتراش با تقارن کامل",
      "پرداخت آینه‌ای دو مرحله‌ای روی طلای ۷۵۰ عیار",
    ],
    packagingNote:
      "جعبه هدیه مخمل سرمه‌ای تیره با روبان ابریشمی طلایی و شناسنامه عیار",
    sizeLabel: "سایز انگشتر",
    sizes: ["۵۲", "۵۴", "۵۶", "۵۸"],
    image: "/demo/jewerly-store/ring-gold-1.webp",
  },
  {
    id: "zt-rg-02",
    name: "انگشتر سیگنت معماری سروش",
    englishSubtitle: "Soroush Baguette Signet Ring",
    category: "gold-rings",
    categoryLabel: "انگشتر طلا",
    pieceType: "ring",
    metal: "gold",
    purityLabel: "طلای ۱۸ عیار",
    weightGrams: "۶.۴ گرم",
    stoneSpec: "ردیف برلیان تراش باگت کانال‌نشین",
    price: 38900000,
    hallmarkCode: "ZT-750-RG24",
    featured: true,
    description:
      "فرم هندسی جسورانه و پخ‌خورده با سطح طلای مات برس‌خورده که با یک خط مورب از نگین‌های تراش باگت در قاب زرین تقسیم شده است.",
    craftsmanshipNotes: [
      "وزن سنگین و ساختار توپر دست‌تراش برای ماندگاری نسل‌به‌نسل",
      "تضاد چشمگیر سطح ساتن مات با لبه‌های صیقلی آینه‌ای",
      "نشان استاندارد عیار ۱۸ و مهر گالری زرین‌تاج",
    ],
    packagingNote:
      "باکس چوبی لاک‌خورده مشکی با آستر مخمل ضدخش و فاکتور رسمی",
    sizeLabel: "سایز انگشتر",
    sizes: ["۵۲", "۵۴", "۵۶", "۵۸"],
    image: "/demo/jewerly-store/ring-gold-2.webp",
  },
  {
    id: "zt-rs-01",
    name: "انگشتر هالو کوشن مهتاب",
    englishSubtitle: "Mahtab Cushion Halo Silver Ring",
    category: "silver-rings",
    categoryLabel: "انگشتر نقره",
    pieceType: "ring",
    metal: "silver",
    purityLabel: "نقره ۹۲۵",
    weightGrams: "۴.۲ گرم",
    stoneSpec: "نگین مرکزی تراش کوشن با هاله پاوِه",
    price: 5450000,
    hallmarkCode: "ZT-925-RS08",
    featured: true,
    description:
      "نقره استرلینگ ۹۲۵ با آبکاری ضخیم رودیوم سفید، مزین به نگین درشت تراش کوشن در میان هاله‌ای درخشان از ریزنگین‌های اتمی درجه یک سوئیسی.",
    craftsmanshipNotes: [
      "آبکاری رودیوم سه‌لایه ضدحساسیت با درخشش هم‌تراز طلای سفید",
      "چنگ‌گیری دقیق برای ثبات و امنیت کامل نگین مرکزی",
      "بازوی ظریف و سبک مناسب استفاده روزمره و مجلسی",
    ],
    packagingNote:
      "جعبه مخمل زغالی با کاور محافظ آنتی‌تارنیش مخصوص نقره",
    sizeLabel: "سایز انگشتر",
    sizes: ["۵۲", "۵۴", "۵۶", "۵۸"],
    image: "/demo/jewerly-store/ring-silver-1.webp",
  },
  {
    id: "zt-rs-02",
    name: "حلقه یاقوت کبود نیلگون",
    englishSubtitle: "Nilgoon Sapphire Bezel Silver Band",
    category: "silver-rings",
    categoryLabel: "انگشتر نقره",
    pieceType: "ring",
    metal: "silver",
    purityLabel: "نقره ۹۲۵",
    weightGrams: "۵.۸ گرم",
    stoneSpec: "یاقوت کبود بیضی‌تراش بزل‌نشین",
    price: 6200000,
    hallmarkCode: "ZT-925-RS19",
    description:
      "رینگ مینیمال نقره ۹۲۵ با بافت برس‌خورده افقی و نگین یاقوت کبود سرمه‌ای عمیق که با تکنیک مخراج هم‌سطح (Bezel) در دل فلز جای گرفته است.",
    craftsmanshipNotes: [
      "طراحی کم‌ارتفاع و مدرن بدون گیرکردن به پارچه و لباس",
      "سطح بیرونی برس‌خورده خطی با داخل صیقلی راحت",
      "حکاکی لیزری عیار ۹۲۵ در دیواره داخلی",
    ],
    packagingNote:
      "بسته‌بندی لوکس زرین‌تاج به همراه ضمانت ثبات آبکاری",
    sizeLabel: "سایز انگشتر",
    sizes: ["۵۲", "۵۴", "۵۶", "۵۸"],
    image: "/demo/jewerly-store/ring-silver-2.webp",
  },
  {
    id: "zt-ng-01",
    name: "گردنبند آویز زمردین زرین‌دخت",
    englishSubtitle: "Zarrindokht Emerald-Cut Gold Pendant",
    category: "gold-necklaces",
    categoryLabel: "گردنبند طلا",
    pieceType: "necklace",
    metal: "gold",
    purityLabel: "طلای ۱۸ عیار",
    weightGrams: "۴.۵ گرم",
    stoneSpec: "نگین برلیان تراش امرالد ۱.۴ قیراط",
    price: 34200000,
    hallmarkCode: "ZT-750-NG03",
    featured: true,
    description:
      "آویز باشکوه تراش پله‌ای امرالد با قاب چهارچنگ ظریف روی زنجیر دولایه بافت کلاسیک طلای ۱۸ عیار که جلوه‌ای اشرافی به خط گردن می‌بخشد.",
    craftsmanshipNotes: [
      "قفل طوطی مستحکم با حلقه تنظیم‌پذیر تغییر طول",
      "تراش پله‌ای آینه‌ای برای انعکاس نور شفاف و عمیق",
      "دارای کد ردیابی اتحادیه طلا و جواهر تهران",
    ],
    packagingNote:
      "باکس ایستاده مخمل ابسیدین مخصوص گردنبند همراه با ساک هدیه طلاکوب",
    sizeLabel: "طول زنجیر",
    sizes: ["۴۰ سانتی‌متر", "۴۵ سانتی‌متر", "۵۰ سانتی‌متر"],
    image: "/demo/jewerly-store/necklace-gold-1.webp",
  },
  {
    id: "zt-ng-02",
    name: "گردنبند مدالیون خورشید و زنجیر ابریشمی",
    englishSubtitle: "Aftab Herringbone & Medallion Necklace",
    category: "gold-necklaces",
    categoryLabel: "گردنبند طلا",
    pieceType: "necklace",
    metal: "gold",
    purityLabel: "طلای ۱۸ عیار",
    weightGrams: "۸.۷ گرم",
    stoneSpec: "مدالیون حکاکی برجسته تمام طلا",
    price: 49600000,
    hallmarkCode: "ZT-750-NG17",
    featured: true,
    description:
      "ترکیبی ماندگار از زنجیر پهن هیرینگ‌بون ایتالیایی و مدالیون سکه خورشید با حکاکی شعاع‌های ظریف، الهام‌گرفته از هنر زرگری باستانی ایران.",
    craftsmanshipNotes: [
      "زنجیر منعطف با نشست روان و درخشش یکپارچه روی پوست",
      "حکاکی دوطرفه مدالیون با حاشیه دانه‌تسبیحی",
      "تضمین اصالت طلای ۱۸ عیار با فاکتور رسمی معتبر",
    ],
    packagingNote:
      "ارسال در جعبه تشریفاتی زرین‌تاج با پلمب مومی و بیمه کامل محموله",
    sizeLabel: "طول زنجیر",
    sizes: ["۴۰ سانتی‌متر", "۴۵ سانتی‌متر", "۵۰ سانتی‌متر"],
    image: "/demo/jewerly-store/necklace-gold-2.webp",
  },
  {
    id: "zt-ns-01",
    name: "گردنبند آویز اشکی سپیده",
    englishSubtitle: "Sepideh Pear Solitaire Silver Necklace",
    category: "silver-necklaces",
    categoryLabel: "گردنبند نقره",
    pieceType: "necklace",
    metal: "silver",
    purityLabel: "نقره ۹۲۵",
    weightGrams: "۳.۶ گرم",
    stoneSpec: "تک‌نگین تراش گلابی (Pear Cut)",
    price: 4850000,
    hallmarkCode: "ZT-925-NS05",
    description:
      "ظرافت محض در قالب یک تک‌نگین اشکی تراش دقیق آویخته از آویز دوشاخه و زنجیر ریزبافت نقره ۹۲۵ با روکش محافظ رودیوم.",
    craftsmanshipNotes: [
      "جلوگیری از چرخش آویز با طراحی دقیق حلقه اتصال",
      "روکش براق ضدتیرگی مناسب استفاده طولانی‌مدت",
      "مناسب برای لایه‌بندی با گردنبندهای کوتاه‌تر",
    ],
    packagingNote:
      "جعبه مخمل مشکی با کارت ضمانت نقره ۹۲۵ و فاکتور رسمی",
    sizeLabel: "طول زنجیر",
    sizes: ["۴۰ سانتی‌متر", "۴۵ سانتی‌متر", "۵۰ سانتی‌متر"],
    image: "/demo/jewerly-store/necklace-silver-1.webp",
  },
  {
    id: "zt-ns-02",
    name: "چوکر مروارید باروک و زنجیر صدف",
    englishSubtitle: "Sadaf Baroque Pearl & Silver Collar",
    category: "silver-necklaces",
    categoryLabel: "گردنبند نقره",
    pieceType: "necklace",
    metal: "silver",
    purityLabel: "نقره ۹۲۵",
    weightGrams: "۱۱.۲ گرم",
    stoneSpec: "مرواریدهای طبیعی آب شیرین باروک",
    price: 8900000,
    hallmarkCode: "ZT-925-NS21",
    featured: true,
    description:
      "گردنبند دولایه هنری متشکل از مرواریدهای سفید باروک با فرم ارگانیک یکتا در هم‌نشینی با زنجیر میله‌ای نقره ۹۲۵ دست‌ساز.",
    craftsmanshipNotes: [
      "انتخاب دست‌چین مرواریدها با درخشش صدفی بالا و فرم طبیعی",
      "اتصالات حلقه‌ای لحیم‌شده از نقره استرلینگ مستحکم",
      "تضمین اصالت مروارید طبیعی و فلز ۹۲۵ عیار",
    ],
    packagingNote:
      "جعبه کلکسیونی بزرگ با بالشتک مخملی ابریشمی و راهنمای نگهداری مروارید",
    sizeLabel: "طول زنجیر",
    sizes: ["۴۰ سانتی‌متر", "۴۵ سانتی‌متر", "۵۰ سانتی‌متر"],
    image: "/demo/jewerly-store/necklace-silver-2.webp",
  },
];
