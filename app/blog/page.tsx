import type { Metadata } from "next";
import BlogFrame from "../../components/BlogFrame";
import { blogArticles } from "./articles";

export const metadata: Metadata = {
  title: "راهنمای ریلز و تولید محتوای اینستاگرام | رضا دورقی",
  description:
    "راهنماها و تجربه‌های عملی دربارهٔ انتخاب فرمت ریلز، تدوین و برنامه‌ریزی محتوای اینستاگرام.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    type: "website",
    title: "راهنمای ریلز و تولید محتوای اینستاگرام | رضا دورقی",
    description:
      "راهنماها و تجربه‌های عملی دربارهٔ انتخاب فرمت ریلز و برنامه‌ریزی محتوا.",
    url: "/blog/",
  },
};

export default function BlogIndexPage() {
  return (
    <BlogFrame>
      <section className="rounded-[28px] bg-[var(--mint)] p-7 sm:p-10">
        <p className="mb-2 font-semibold text-[var(--blue)]">مطالب کاربردی</p>
        <h1 className="mb-3 text-3xl font-black leading-[1.5] sm:text-4xl">
          راهنمای ریلز و تولید محتوای اینستاگرام
        </h1>
        <p className="max-w-[65ch] text-[var(--mute)]">
          تجربه‌ها و راهنمایی‌هایی برای انتخاب قالب ویدیویی، ساخت سناریو و
          برنامه‌ریزی محتوا متناسب با هدف هر کسب‌وکار.
        </p>
      </section>

      <section className="py-10" aria-label="فهرست مطالب">
        <div className="grid gap-4">
          {blogArticles.map((article) => (
            <article
              className="rounded-[22px] border border-[var(--lilac)] bg-white p-6"
              key={article.href}
            >
              <p className="mb-2 text-sm font-semibold text-[var(--blue)]">
                {article.category}
              </p>
              <h2 className="mb-2 text-xl font-black leading-8">
                <a className="hover:text-[var(--blue)]" href={article.href}>
                  {article.title}
                </a>
              </h2>
              <p className="mb-4 max-w-[70ch] text-[var(--mute)]">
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
    </BlogFrame>
  );
}
