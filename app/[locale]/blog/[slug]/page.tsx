import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedBlogFrame from "../../../../components/LocalizedBlogFrame";
import JsonLd from "../../../../components/JsonLd";
import { isLocalizedLocale, localizedCopy, supportedLocales } from "../../../../lib/localized-copy";
import { socialImage } from "../../../../lib/social-metadata";
import { articleStructuredData, breadcrumbStructuredData } from "../../../../lib/structured-data";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    localizedCopy[locale].blogArticles.map((article) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocalizedLocale(locale)) return {};
  const copy = localizedCopy[locale];
  const article = copy.blogArticles.find((item) => item.slug === slug);
  if (!article) return {};
  const path = `/${locale}/blog/${slug}/`;
  return {
    title: `${article.title} | ${copy.name}`,
    description: article.description,
    alternates: {
      canonical: path,
      languages: {
        fa: `/blog/${slug}/`,
        en: `/en/blog/${slug}/`,
        ar: `/ar/blog/${slug}/`,
      },
    },
    openGraph: { type: "article", title: article.title, description: article.description, url: path, images: [socialImage] },
  };
}

export default async function LocalizedArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  const copy = localizedCopy[locale];
  const article = copy.blogArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <LocalizedBlogFrame locale={locale} path={`blog/${slug}`}>
      <article className="mx-auto max-w-[760px] pt-8">
        <JsonLd data={articleStructuredData({
          headline: article.title,
          description: article.description,
          url: `https://shahzadedesign-netizen.github.io/${locale}/blog/${slug}/`,
          language: copy.lang,
        })} />
        <JsonLd data={breadcrumbStructuredData([
          { name: locale === "ar" ? "الرئيسية" : "Home", path: `/${locale}/` },
          { name: copy.navBlog, path: `/${locale}/blog/` },
          { name: article.title, path: `/${locale}/blog/${slug}/` },
        ])} />
        <p className="mb-3 text-sm font-semibold text-[var(--blue)]">{article.category}</p>
        <h1 className="mb-4 text-3xl font-black leading-[1.35] sm:text-5xl">{article.title}</h1>
        <p className="mb-8 text-lg leading-8 text-[var(--mute)]">{article.intro}</p>
        <div className="space-y-8 leading-8">
          {article.sections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="mb-2 text-xl font-black sm:text-2xl">{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
          <section className="rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8">
            <h2 className="mb-2 text-xl font-black sm:text-2xl">{article.takeawayTitle}</h2>
            <p>{article.takeaway}</p>
            <a className="mt-4 inline-block font-semibold text-[var(--blue)] underline underline-offset-4" href={`/${locale}/#videos`}>{copy.videoPortfolioLink}</a>
          </section>
        </div>
        <p className="mt-8 rounded-[22px] border border-[var(--line)] bg-[var(--card)] p-6">
          <a className="font-bold text-[var(--blue)] underline underline-offset-4" href={`/${locale}/#contact`}>{article.cta}</a>
        </p>
      </article>
    </LocalizedBlogFrame>
  );
}
