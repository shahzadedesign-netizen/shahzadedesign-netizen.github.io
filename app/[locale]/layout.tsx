import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "../globals.css";
import GoogleAnalytics from "../../components/GoogleAnalytics";
import { isLocalizedLocale, localizedCopy, supportedLocales } from "../../lib/localized-copy";
import { siteIcon, socialImage } from "../../lib/social-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  icons: { icon: siteIcon },
  metadataBase: new URL("https://shahzadedesign-netizen.github.io"),
  openGraph: {
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage.url],
  },
};

export default async function LocalizedLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  const copy = localizedCopy[locale];

  return (
    <html dir={copy.dir} lang={copy.lang}>
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] leading-[1.9]">
        <div dir={copy.dir} lang={copy.lang}>{children}</div>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
