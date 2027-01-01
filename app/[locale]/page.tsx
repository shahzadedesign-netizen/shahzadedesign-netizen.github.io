import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedHome from "../../components/LocalizedHome";
import { isLocalizedLocale, localizedCopy, supportedLocales } from "../../lib/localized-copy";
import { socialImage } from "../../lib/social-metadata";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) return {};
  const copy = localizedCopy[locale];
  return {
    title: copy.seoTitle,
    description: copy.seoDescription,
    alternates: {
      canonical: `/${locale}/`,
      languages: { fa: "/", en: "/en/", ar: "/ar/" },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AR" : "en_US",
      siteName: copy.name,
      title: copy.seoTitle,
      description: copy.seoDescription,
      url: `/${locale}/`,
      images: [socialImage],
    },
  };
}

export default async function LocalizedHomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return <LocalizedHome locale={locale} />;
}
