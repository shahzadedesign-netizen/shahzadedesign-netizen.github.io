import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import BeforeAfterCarousel from "../../components/BeforeAfterCarousel";
import AIVideoSection from "../../components/AIVideoSection";
import HomeTop from "../../components/HomeTop";
import JsonLd from "../../components/JsonLd";
import { ReelsFAQ, ReelsServices } from "../../components/ReelsServiceSections";
import ResponsiveVideo from "../../components/ResponsiveVideo";
import { getAIVideos } from "../../lib/ai-videos";
import { aiVideoDescriptions, aiVideoTitles } from "../../lib/ai-video-copy";
import { getCollectionImageAlt, getCollectionImages } from "../../lib/collection-images";
import { organizationStructuredData } from "../../lib/structured-data";
import { blogArticles } from "./blog/articles";

const dataImage = (filename: string) =>
  existsSync(join(process.cwd(), "public", "data", "images", filename))
    ? `/data/images/${filename}`
    : "";

const dataVideo = (filename: string) =>
  existsSync(join(process.cwd(), "public", "data", "videos", filename))
    ? `/data/videos/${filename}`
    : "";

const buttonClassName =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7C4DFF_0%,#9B5CF6_100%)] px-6 py-[10px] font-semibold text-white focus-visible:outline-3 focus-visible:outline-[var(--accent-light)] focus-visible:outline-offset-[3px]";
const secondaryButtonClassName =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--peach)] px-6 py-[10px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sky)] focus-visible:outline-3 focus-visible:outline-[var(--accent-light)] focus-visible:outline-offset-[3px]";

const descriptionClassName = "max-w-[60ch] text-[var(--mute)]";

const videoProjects = [
  {
    src: dataVideo("v1.mp4"),
    poster: dataImage("v1.webp"),
    label: "ریلز معرفی فناوری و ابزارهای روز با حضور متخصص",
    title: "تدوین ریلز آموزشی",
    description:
      "فرمت اجرا: متخصص روبه‌روی دوربین، ترندهای تازهٔ فناوری و ابزارهای روز را معرفی می‌کند و در پایان، یک آموزش کوتاه یا مسیر عملی به مخاطب ارائه می‌دهد.",
  },
  {
    src: dataVideo("v2.mp4"),
    poster: dataImage("v2.webp"),
    label: "ویدیوی پرگرافیک و موشن‌محور",
    title: "ریلز موشن‌گرافیک",
    description:
      "فرمت اجرا: محتوایی پرگرافیک و موشن‌محور برای جلب توجه و ساخت فضایی پویا و پرانرژی؛ مناسب برندها و افرادی که محتوای پرتحرک می‌خواهند.",
  },
  {
    src: dataVideo("v3.mp4"),
    poster: dataImage("v3.webp"),
    label: "ویدیوی داستانی به سبک بلاگری",
    title: "ریلز بلاگری و طنز",
    description:
      "فرمت اجرا: محتوای بلاگری با اجرای طبیعی و سناریوی کوتاه؛ از طنز و موضوعات اجتماعی تا روایت‌های روزمره. مناسب محتوای واقعی و عمومی؛ این نمونه بیش از ۸۲۵ هزار بازدید گرفته است.",
  },
  {
    src: dataVideo("v4.mp4"),
    poster: dataImage("v4.webp"),
    label: "ویدیوی هدفمند جذب مشتری و فروش",
    title: "ریلز تبلیغاتی فروش",
    description:
      "فرمت اجرا: محتوای هدفمند جذب مشتری و فروش، با ترکیب گرافیک، سناریوی دقیق و اجرای قوی. همین ویدیو بیش از ۷۰۰ مشتری فعال جذب کرد و فروش موفقی رقم زد.",
  },
];

function DataImage({
  filename,
  alt,
  sizes,
  fit = "contain",
}: {
  filename: string;
  alt: string;
  sizes: string;
  fit?: "contain" | "cover";
}) {
  const src = dataImage(filename);

  if (!src) return null;

  return (
    <Image
      className={fit === "contain" ? "object-contain" : "object-cover"}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading="lazy"
      unoptimized
    />
  );
}

const growthProjects = [
  {
    title: "آموزش هوش مصنوعی",
    followers: "۱۲۰ هزار",
    theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]",
    beforeImage: dataImage("ai-before.webp"),
    afterImage: dataImage("ai-after.webp"),
  },
  {
    title: "آموزش اینستاگرام",
    followers: "۷۰ هزار",
    theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]",
    beforeImage: dataImage("instagram-before.webp"),
    afterImage: dataImage("instagram-after-optimized.webp"),
  },
  {
    title: "پزشکی",
    followers: "۲۷ هزار",
    theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]",
    beforeImage: dataImage("medical-before.webp"),
    afterImage: dataImage("medical-after.webp"),
  },
  {
    title: "طلا و جواهر",
    followers: "۵ هزار",
    theme: "bg-[linear-gradient(135deg,#211B4A_0%,#17133A_100%)]",
    beforeImage: dataImage("jewelry-before.webp"),
    afterImage: dataImage("jewelry-after.webp"),
  },
];

const graphicItems = [
  { filename: "g1-optimized.webp", alt: getCollectionImageAlt("g1-optimized.webp", "fa") },
  { filename: "g2.jpg", alt: "نمونه‌کار طراحی گرافیک برای شبکه‌های اجتماعی، بخش دوم" },
  { filename: "g3.jpg", alt: "نمونه‌کار طراحی گرافیک برای شبکه‌های اجتماعی، بخش سوم" },
  { filename: "g4.jpg", alt: "نمونه‌کار طراحی گرافیک برای شبکه‌های اجتماعی، بخش چهارم" },
  { filename: "g5.jpg", alt: "نمونه‌کار طراحی گرافیک برای شبکه‌های اجتماعی، بخش پنجم" },
  { filename: "g6.jpg", alt: "نمونه‌کار طراحی گرافیک برای شبکه‌های اجتماعی، بخش ششم" },
];

export default function Home() {
  const collectionGraphicItems = getCollectionImages().filter((item) => item.shape === "wide");
  const availableGraphicItems = collectionGraphicItems.length > 0
    ? collectionGraphicItems.map((item) => ({
        filename: item.filename,
        src: item.src,
        alt: getCollectionImageAlt(item.filename, "fa"),
      }))
    : graphicItems
        .filter((item) => dataImage(item.filename))
        .map((item) => ({ ...item, src: dataImage(item.filename) }));

  return (
    <>
      <JsonLd data={organizationStructuredData("رضا دورقی")} />
      <HomeTop
        direction="rtl"
        heroContact="ثبت درخواست همکاری"
        heroDescription="از ایده و سناریو تا تدوین و طراحی؛ ویدیوهایی متناسب با مخاطب و هدف کسب‌وکار شما."
        heroNote="من رضا دورقی، تدوینگر ریلز هستم و پروژه‌های شما را به صورت حضوری و آنلاین انجام می‌دهم."
        heroImageAlt="تصویر رضا دورقی، تدوینگر ریلز و طراح گرافیک"
        heroTitle={<>تدوین ریلز و ویدیوی تبلیغاتی<br />برای اینستاگرام</>}
        heroWork="دیدن نمونه‌کارها"
        homeHref="/"
        lang="fa"
        locale="fa"
        name="رضا دورقی"
        navLinks={[
          { href: "#videos", label: "تدوین ویدیو" },
          { href: "#ai-videos", label: "ویدیوهای AI" },
          { href: "#growth", label: "رشد پیج‌ها" },
          { href: "#design", label: "طراحی گرافیک" },
          { href: "#about", label: "درباره من" },
          { href: "/blog/", label: "مطالب کاربردی" },
        ]}
      />

      <main className="mx-auto w-[calc(100%-32px)] max-w-[1100px]">

        <section className="scroll-mt-3 py-14" id="videos">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            نمونه کار تدوین ریلز اینستاگرام
          </h2>
          <p className={descriptionClassName}>
            از محتوای آموزشی تا ویدیوهای تبلیغاتی؛ با شروع روشن، ریتم مناسب و
            انتقال واضح پیام.
          </p>
          <div className="portfolio-horizontal-scroll mt-6 grid grid-cols-4 gap-4 max-[800px]:flex max-[800px]:snap-x max-[800px]:snap-mandatory max-[800px]:overflow-x-auto">
            {videoProjects.map((video) => (
              <article
                className="flex min-w-0 flex-col items-center max-[800px]:w-[70%] max-[800px]:max-w-[220px] max-[800px]:flex-none max-[800px]:snap-start"
                key={video.src}
              >
                <ResponsiveVideo
                  className="max-w-[220px] bg-[var(--media-bg)]"
                  label={video.label}
                  poster={video.poster}
                  src={video.src}
                />
                <h3 className="mt-3 w-full max-w-[220px] text-start text-base font-black leading-7">
                  {video.title}
                </h3>
                <p className="mt-3 max-w-[220px] text-sm leading-7 text-[var(--mute)]">
                  {video.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <AIVideoSection
          description="نمونه‌هایی از ویدیوهایی که با ابزارهای هوش مصنوعی ساخته‌ام."
          descriptions={aiVideoDescriptions.fa}
          headings={aiVideoTitles.fa}
          emptyMessage="نمونه‌های ویدیویی AI به‌زودی اینجا قرار می‌گیرند."
          title="ویدیوهای ساخته‌شده با هوش مصنوعی"
          videos={getAIVideos()}
        />

        <section
          className="my-8 scroll-mt-3 rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-[32px_clamp(20px,5vw,56px)] sm:my-10"
          id="growth"
        >
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            نتیجهٔ رشد ۴ پیج در ۶۰ روز
          </h2>
          <p className={descriptionClassName}>
            برای هر پیج، مسیر محتوا متناسب با حوزه و مخاطبان همان کسب‌وکار
            برنامه‌ریزی شد.
          </p>
          <div className="text-[clamp(3rem,10vw,6rem)] font-black leading-[1.4] text-[var(--accent-light)]">
            ۲۲۲ هزار
          </div>
          <p className={descriptionClassName}>
            مجموع افزایش دنبال‌کنندگان در چهار پروژهٔ اخیر، طی ۶۰ روز
          </p>
          <BeforeAfterCarousel projects={growthProjects} />
        </section>

        <ReelsServices
          direction="rtl"
          copy={{
            servicesTitle: "خدمات تدوین ریلز شامل چه چیزهایی است؟",
            servicesItems: [
              "برش و ریتم‌بندی",
              "زیرنویس فارسی",
              "موشن‌گرافیک",
              "صداگذاری",
              "انتخاب موسیقی",
              "اصلاح رنگ",
              "طراحی کاور",
            ],
            servicesDescription: "اگر لازم باشد، ایده و سناریو را هم آماده می‌کنم.",
            processTitle: "روند سفارش تدوین ریلز",
            processSteps: [
              "گفت‌وگو دربارهٔ هدف پیج",
              "سناریو",
              "دریافت فیلم خام",
              "تدوین",
              "اصلاحات و تحویل نهایی",
            ],
            pricingTitle: "هزینهٔ تدوین ریلز چقدر است؟",
            pricingDescription:
              "هزینه به مدت ویدیو، مقدار موشن‌گرافیک، نیاز به سناریو و تعداد ویدیو بستگی دارد. برای برآورد قیمت پیام بدهید.",
          }}
        />

        <section className="scroll-mt-3 py-14" id="design">
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            طراحی گرافیک برای هویت یکپارچهٔ برند
          </h2>
          <p className={descriptionClassName}>
            از پست و استوری تا محتوای تبلیغاتی؛ طراحی‌هایی هماهنگ با هویت و پیام
            برندتان.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {availableGraphicItems.map((item) => (
              <div
                className={`relative aspect-[7/5] overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--media-bg)] ${availableGraphicItems.length === 1 ? "w-full max-w-[700px]" : "w-[calc(25%_-_12px)] max-[800px]:w-[calc(50%_-_8px)]"}`}
                key={item.filename}
              >
                <Image
                  className="object-contain"
                  src={item.src}
                  alt={item.alt}
                  sizes={availableGraphicItems.length === 1 ? "(max-width: 800px) 100vw, 700px" : "(max-width: 800px) 50vw, 275px"}
                  fill
                  loading="lazy"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </section>

        <section
          className="my-14 grid scroll-mt-3 grid-cols-[240px_1fr] items-center gap-8 rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 max-[800px]:my-10 max-[800px]:grid-cols-1"
          id="about"
        >
          <div className="relative aspect-square w-full max-w-[200px] overflow-hidden rounded-full border border-[var(--line)] bg-[var(--peach)] min-[801px]:max-w-none">
            <DataImage filename="me.webp" alt="تصویر رضا دورقی، تدوینگر و طراح گرافیک" sizes="240px" fit="cover" />
          </div>
          <div>
            <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
              رضا دورقی | تدوینگر و طراح گرافیک
            </h2>
            <p className={descriptionClassName}>
              بیش از ۷ سال است در تولید محتوای بصری فعالیت می‌کنم. تدوین، طراحی
              گرافیک و برنامه‌ریزی محتوا را کنار هم پیش می‌برم تا خروجی نهایی با
              هویت برند هماهنگ باشد و پیام روشنی برای مخاطب داشته باشد.
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-2 [direction:ltr]">
              <span className="rounded-full border border-[var(--line)] bg-[var(--peach)] px-4 py-[6px] font-semibold text-[var(--mute)]">
                Premiere Pro
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--peach)] px-4 py-[6px] font-semibold text-[var(--mute)]">
                After Effects
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--peach)] px-4 py-[6px] font-semibold text-[var(--mute)]">
                Photoshop
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--peach)] px-4 py-[6px] font-semibold text-[var(--mute)]">
                Audition
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--peach)] px-4 py-[6px] font-semibold text-[var(--mute)]">
                Figma
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--peach)] px-4 py-[6px] font-semibold text-[var(--mute)]">
                Blender
              </span>
            </div>
          </div>
        </section>

        <section className="py-14" id="blog">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
                راهنمای تولید محتوای ویدیویی
              </h2>
              <p className={descriptionClassName}>
                نکته‌ها و تجربه‌های کاربردی برای انتخاب فرمت ریلز و برنامه‌ریزی
                محتوای پیج.
              </p>
            </div>
            <a
              className="font-semibold text-[var(--blue)] underline underline-offset-4"
              href="/blog/"
            >
              همهٔ مطالب
            </a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
            {blogArticles.map((article) => (
              <article
                className="rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6"
                key={article.href}
              >
                <h3 className="mb-2 text-xl font-black leading-8">
                  <a className="hover:text-[var(--blue)]" href={article.href}>
                    {article.title}
                  </a>
                </h3>
                <p className={`${descriptionClassName} mb-4`}>
                  {article.description}
                </p>
                <a
                  className="font-semibold text-[var(--blue)] underline underline-offset-4"
                  href={article.href}
                >
                  خواندن مطلب
                </a>
              </article>
            ))}
          </div>
        </section>

        <ReelsFAQ
          copy={{
            faqTitle: "سؤالات پرتکرار",
            faqItems: [
              {
                question: "امکان همکاری آنلاین هست؟",
                answer: "بله، فایل‌ها را آنلاین می‌فرستید و خروجی را همان‌طور تحویل می‌گیرید.",
              },
              {
                question: "سناریو هم می‌نویسید؟",
                answer: "بله، از ایده و سناریو تا تدوین قابل انجام است.",
              },
              {
                question: "تحویل هر ریلز چقدر طول می‌کشد؟",
                answer: "بسته به پیچیدگی کار، بین یک تا سه روز.",
              },
              {
                question: "چند بار می‌توانم اصلاح بخواهم؟",
                answer: "هر پروژه یک بار اصلاح دارد.",
              },
              {
                question: "فیلم‌برداری هم انجام می‌دهید؟",
                answer: "بله، فیلم‌برداری را هم به صورت حرفه‌ای انجام می‌دهم.",
              },
            ],
          }}
        />

        <section
          className="mt-14 mb-8 scroll-mt-3 rounded-[32px] border border-[var(--line)] bg-[var(--card)] p-[40px_20px] text-center sm:p-[48px_32px] max-[800px]:mt-10"
          id="contact"
        >
          <h2 className="mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-black leading-[1.5]">
            برای پروژهٔ بعدی‌تان آماده‌اید؟
          </h2>
          <p className={`${descriptionClassName} mx-auto mb-6`}>
            جزئیات پروژه و هدفتان را بفرستید تا دربارهٔ مسیر مناسب همکاری صحبت
            کنیم.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a className={buttonClassName} href="https://t.me/reezinsta">
              شروع گفت‌وگو در تلگرام
            </a>
            <a className={secondaryButtonClassName} href="tel:+989016652526">
              تماس با رضا
            </a>
            <a className={secondaryButtonClassName} href="https://instagram.com/reezinsta">
              دیدن صفحهٔ اینستاگرام
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
