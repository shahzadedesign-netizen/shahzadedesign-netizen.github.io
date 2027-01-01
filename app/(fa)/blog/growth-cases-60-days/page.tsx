import type { Metadata } from "next";
import BlogFrame from "../../../../components/BlogFrame";
import JsonLd from "../../../../components/JsonLd";
import { socialImage } from "../../../../lib/social-metadata";
import { articleStructuredData, breadcrumbStructuredData } from "../../../../lib/structured-data";

const articleHeadline = "نتایج چهار پروژهٔ رشد پیج در ۶۰ روز";
const articleDescription = "مرور نتایج ثبت‌شده در چهار پروژهٔ رشد پیج در حوزه‌های آموزش هوش مصنوعی، آموزش اینستاگرام، پزشکی و طلا و جواهر.";

export const metadata: Metadata = {
  title: "نتایج چهار پروژهٔ رشد پیج در ۶۰ روز | رضا دورقی",
  description:
    "مرور نتایج ثبت‌شده در چهار پروژهٔ رشد پیج در حوزه‌های آموزش هوش مصنوعی، آموزش اینستاگرام، پزشکی و طلا و جواهر.",
  alternates: {
    canonical: "/blog/growth-cases-60-days/",
    languages: {
      fa: "/blog/growth-cases-60-days/",
      en: "/en/blog/growth-cases-60-days/",
      ar: "/ar/blog/growth-cases-60-days/",
    },
  },
  openGraph: {
    type: "article",
    title: "نتایج چهار پروژهٔ رشد پیج در ۶۰ روز",
    description:
      "چهار پروژه در حوزه‌های متفاوت، با برنامهٔ محتوای متناسب با هر کسب‌وکار.",
    url: "/blog/growth-cases-60-days/",
    images: [socialImage],
  },
};

const results = [
  { title: "آموزش هوش مصنوعی", followers: "۱۲۰ هزار" },
  { title: "آموزش اینستاگرام", followers: "۷۰ هزار" },
  { title: "پزشکی", followers: "۲۷ هزار" },
  { title: "طلا و جواهر", followers: "۵ هزار" },
];

export default function GrowthCasesArticle() {
  return (
    <BlogFrame path="/blog/growth-cases-60-days">
      <article className="pt-6">
        <JsonLd data={articleStructuredData({
          headline: articleHeadline,
          description: articleDescription,
          url: "https://shahzadedesign-netizen.github.io/blog/growth-cases-60-days/",
          language: "fa",
        })} />
        <JsonLd data={breadcrumbStructuredData([
          { name: "خانه", path: "/" },
          { name: "مطالب کاربردی", path: "/blog/" },
          { name: articleHeadline, path: "/blog/growth-cases-60-days/" },
        ])} />
        <p className="mb-2 font-semibold text-[var(--blue)]">مطالعهٔ موردی</p>
        <h1 className="mb-4 text-3xl font-black leading-[1.5] sm:text-4xl">
          {articleHeadline}
        </h1>
        <p className="mb-8 max-w-[70ch] text-lg text-[var(--mute)]">
          این چهار پروژه در حوزه‌های متفاوت اجرا شدند. مجموع افزایش دنبال‌کنندگان
          ثبت‌شده در آن‌ها ۲۲۲ هزار نفر طی ۶۰ روز بود.
        </p>

        <div className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
          {results.map((result) => (
            <div
              className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5"
              key={result.title}
            >
              <h2 className="mb-1 text-lg font-black">{result.title}</h2>
              <p className="text-[var(--mute)]">
                افزایش دنبال‌کننده: {result.followers}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-6 leading-8">
          <section>
            <h2 className="mb-2 text-2xl font-black">یک نسخه برای همهٔ پیج‌ها وجود ندارد</h2>
            <p>
              حوزهٔ آموزشی، پزشکی و فروش طلا و جواهر با سؤال‌ها و انتظارهای
              متفاوتی روبه‌رو هستند. برای همین در این پروژه‌ها مسیر محتوا با توجه
              به حوزه و مخاطبان هر پیج برنامه‌ریزی شد؛ نتیجهٔ یک پیج را نباید
              بدون شناخت شرایط، برای پیج دیگری نسخه کرد.
            </p>
          </section>
          <section>
            <h2 className="mb-2 text-2xl font-black">این عددها چه چیزی را نشان می‌دهند؟</h2>
            <p>
              عددها خروجی ثبت‌شدهٔ همین چهار پروژه‌اند و به‌تنهایی تضمین‌کنندهٔ
              نتیجهٔ آینده نیستند. هدف از نمایش آن‌ها شفاف‌کردن سابقهٔ کار است؛
              برای ارزیابی یک مسیر، باید هدف، مخاطب و وضعیت فعلی همان کسب‌وکار هم
              بررسی شود.
            </p>
          </section>
          <section className="rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6">
            <h2 className="mb-2 text-2xl font-black">نتیجهٔ پروژهٔ شما از هدفش شروع می‌شود</h2>
            <p>
              اگر می‌خواهید برای پیجتان برنامهٔ محتوا و ویدیوی مناسب داشته باشید،
              اول دربارهٔ مخاطب و نتیجه‌ای که دنبال می‌کنید صحبت کنیم.
            </p>
            <a
              className="mt-4 inline-block font-semibold text-[var(--blue)] underline underline-offset-4"
              href="/#contact"
            >
              شروع گفت‌وگو دربارهٔ پروژه
            </a>
            <a
              className="mt-4 inline-block font-semibold text-[var(--blue)] underline underline-offset-4"
              href="/#videos"
            >
              نمونه کار تدوین ریلز
            </a>
          </section>
        </div>
      </article>
    </BlogFrame>
  );
}
