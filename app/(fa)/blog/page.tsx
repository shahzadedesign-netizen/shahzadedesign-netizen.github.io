import type { Metadata } from "next";
import BlogFrame from "../../../components/BlogFrame";
import JsonLd from "../../../components/JsonLd";
import { socialImage } from "../../../lib/social-metadata";
import { breadcrumbStructuredData } from "../../../lib/structured-data";
import { blogArticles } from "./articles";

export const metadata: Metadata = {
  title: "راهنمای ریلز و تولید محتوای اینستاگرام | رضا دورقی",
  description:
    "راهنماها و تجربه‌های عملی دربارهٔ انتخاب فرمت ریلز، تدوین و برنامه‌ریزی محتوای اینستاگرام.",
  alternates: {
    canonical: "/blog/",
    languages: { fa: "/blog/", en: "/en/blog/", ar: "/ar/blog/" },
  },
  openGraph: {
    type: "website",
    title: "راهنمای ریلز و تولید محتوای اینستاگرام | رضا دورقی",
    description:
      "راهنماها و تجربه‌های عملی دربارهٔ انتخاب فرمت ریلز و برنامه‌ریزی محتوا.",
    url: "/blog/",
    images: [socialImage],
  },
};

export default function BlogIndexPage() {
  return (
    <BlogFrame>
      <JsonLd data={breadcrumbStructuredData([
        { name: "خانه", path: "/" },
        { name: "مطالب کاربردی", path: "/blog/" },
      ])} />
      <section className="border-b border-[var(--line)] py-10 sm:py-14">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--blue)]">مطالب کاربردی</p>
        <h1 className="mb-3 max-w-[18ch] text-3xl font-black leading-[1.35] sm:text-5xl">
          راهنمای ریلز و تولید محتوای اینستاگرام
        </h1>
        <p className="max-w-[65ch] text-[var(--mute)]">
          تجربه‌ها و راهنمایی‌هایی برای انتخاب قالب ویدیویی، ساخت سناریو و
          برنامه‌ریزی محتوا متناسب با هدف هر کسب‌وکار.
        </p>
      </section>

      <section className="py-4" aria-label="فهرست مطالب">
        {blogArticles.map((article, index) => (
          <article className="grid gap-4 border-b border-[var(--line)] py-7 sm:grid-cols-[72px_1fr] sm:gap-6" key={article.href}>
            <span className="text-sm font-bold text-[var(--blue)]">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--mute)]">{article.category}</p>
              <h2 className="mb-2 text-xl font-black leading-8 sm:text-2xl"><a className="hover:text-[var(--blue)]" href={article.href}>{article.title}</a></h2>
              <p className="mb-4 max-w-[70ch] text-[var(--mute)]">{article.description}</p>
              <a className="font-semibold text-[var(--blue)] underline underline-offset-4" href={article.href}>خواندن مطلب</a>
            </div>
          </article>
        ))}
      </section>
    </BlogFrame>
  );
}
