import { readdirSync } from "node:fs";
import { extname, join, parse } from "node:path";

export type CollectionImage = {
  filename: string;
  src: string;
  shape: "portrait" | "wide";
};

type ImageAltLocale = "fa" | "en" | "ar";

const collectionImageAlt: Record<ImageAltLocale, Record<string, string>> = {
  fa: {
    "wide-01": "ماکاپ دو گوشی با استوری‌های تبلیغاتی فارسی روی پس‌زمینهٔ زرد",
    "wide-02": "ماکاپ دو گوشی با استوری‌های تبلیغاتی فارسی روی پس‌زمینهٔ بنفش",
    "wide-04": "مجموعه‌ای از قالب‌های استوری آگاهی‌بخشی سلامت با تم آبی",
    "wide-05": "کلاژی از نمونه‌های طراحی پست و استوری برای رویدادها",
    "wide-06": "سه طرح شبکه‌های اجتماعی دربارهٔ محتوا، درآمد و رشد پیج",
    "wide-07": "مجموعه استوری تبلیغ سفر با پیشنهاد رزرو و تخفیف",
    "wide-08": "طرح تبلیغ خدمات نقاشی خودرو در چند قاب شبکه‌های اجتماعی",
    "g1-optimized": "طرح استوری دربارهٔ سقف درآمد ماهانه و مسیرهای رسیدن به آن",
  },
  en: {
    "wide-01": "Two phone mockups showing Persian promotional stories on a yellow background",
    "wide-02": "Two phone mockups showing Persian promotional stories on a purple background",
    "wide-04": "A set of blue health awareness story templates",
    "wide-05": "A collage of social media post and story designs for events",
    "wide-06": "Three social media designs about content, income, and page growth",
    "wide-07": "Travel promotion story designs with a booking offer and discount",
    "wide-08": "A social media design promoting car painting services",
    "g1-optimized": "A story design about monthly income and ways to reach it",
  },
  ar: {
    "wide-01": "نموذجان لهاتفين يعرضان قصصاً ترويجية بالفارسية على خلفية صفراء",
    "wide-02": "نموذجان لهاتفين يعرضان قصصاً ترويجية بالفارسية على خلفية بنفسجية",
    "wide-04": "مجموعة قوالب قصص للتوعية الصحية باللون الأزرق",
    "wide-05": "مجموعة من تصاميم منشورات وقصص التواصل الاجتماعي للفعاليات",
    "wide-06": "ثلاثة تصاميم للتواصل الاجتماعي عن المحتوى والدخل ونمو الصفحة",
    "wide-07": "تصاميم قصص ترويجية للسفر مع عرض حجز وخصم",
    "wide-08": "تصميم للتواصل الاجتماعي يروّج لخدمات طلاء السيارات",
    "g1-optimized": "تصميم قصة عن الدخل الشهري وطرق الوصول إليه",
  },
};

export function getCollectionImageAlt(
  filename: string,
  locale: ImageAltLocale,
): string {
  const key = parse(filename).name.toLowerCase();
  return collectionImageAlt[locale][key] ?? {
    fa: "نمونه‌ای از طراحی گرافیک برای شبکه‌های اجتماعی",
    en: "A graphic design example for social media",
    ar: "نموذج تصميم جرافيكي للتواصل الاجتماعي",
  }[locale];
}

const extensionPriority: Record<string, number> = {
  ".avif": 0,
  ".webp": 1,
  ".jpg": 2,
  ".jpeg": 2,
  ".png": 3,
  ".gif": 4,
};

export function getCollectionImages(): CollectionImage[] {
  const collectionDirectory = join(process.cwd(), "public", "data", "collections");

  try {
    const preferredByName = new Map<string, string>();
    for (const filename of readdirSync(collectionDirectory).filter((item) =>
      /\.(avif|gif|jpe?g|png|webp)$/i.test(item),
    )) {
      const key = parse(filename).name.toLowerCase();
      const previous = preferredByName.get(key);
      if (!previous || extensionPriority[extname(filename).toLowerCase()] < extensionPriority[extname(previous).toLowerCase()]) {
        preferredByName.set(key, filename);
      }
    }

    return [...preferredByName.values()]
      .sort((first, second) => first.localeCompare(second, undefined, { numeric: true, sensitivity: "base" }))
      .map((filename) => ({
        filename,
        src: `/data/collections/${encodeURIComponent(filename)}`,
        shape: /^wide[-_]/i.test(filename) ? "wide" : "portrait",
      }));
  } catch {
    return [];
  }
}
