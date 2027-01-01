import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedBlogFrame from "../../../components/LocalizedBlogFrame";
import JsonLd from "../../../components/JsonLd";
import { isLocalizedLocale, localizedCopy } from "../../../lib/localized-copy";
import { socialImage } from "../../../lib/social-metadata";
import { breadcrumbStructuredData } from "../../../lib/structured-data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) return {};
  const copy = localizedCopy[locale];
  return {
    title: copy.blogIndexTitle,
    description: copy.blogIndexDescription,
    alternates: {
      canonical: `/${locale}/blog/`,
      languages: { fa: "/blog/", en: "/en/blog/", ar: "/ar/blog/" },
    },
    openGraph: { type: "website", title: copy.blogIndexTitle, description: copy.blogIndexDescription, url: `/${locale}/blog/`, images: [socialImage] },
  };
}

export default async function LocalizedBlogIndex({ params }: Props) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  const copy = localizedCopy[locale];
  return (
    <LocalizedBlogFrame locale={locale}>
      <JsonLd data={breadcrumbStructuredData([
        { name: locale === "ar" ? "الرئيسية" : "Home", path: `/${locale}/` },
        { name: copy.navBlog, path: `/${locale}/blog/` },
      ])} />
      <section className="border-b border-[var(--line)] py-10 sm:py-14">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--blue)]">{copy.navBlog}</p>
        <h1 className="mb-3 max-w-[18ch] text-3xl font-black leading-[1.35] sm:text-5xl">{copy.blogIndexTitle}</h1>
        <p className="max-w-[65ch] text-[var(--mute)]">{copy.blogIndexDescription}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {[...new Set(copy.blogArticles.map((article) => article.category))].map((category) => <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-sm" key={category}>{category}</span>)}
        </div>
      </section>
      <section aria-label={copy.allArticles} className="py-4">
        {copy.blogArticles.map((article, index) => (
          <article className="grid gap-4 border-b border-[var(--line)] py-7 sm:grid-cols-[72px_1fr] sm:gap-6" key={article.slug}>
            <span className="text-sm font-bold text-[var(--blue)]">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--mute)]">{article.category}</p>
              <h2 className="mb-2 text-xl font-black leading-8 sm:text-2xl"><a className="hover:text-[var(--blue)]" href={`/${locale}/blog/${article.slug}/`}>{article.title}</a></h2>
              <p className="mb-4 max-w-[70ch] text-[var(--mute)]">{article.description}</p>
              <a className="font-semibold text-[var(--blue)] underline underline-offset-4" href={`/${locale}/blog/${article.slug}/`}>{copy.readArticle}</a>
            </div>
          </article>
        ))}
      </section>
    </LocalizedBlogFrame>
  );
}
