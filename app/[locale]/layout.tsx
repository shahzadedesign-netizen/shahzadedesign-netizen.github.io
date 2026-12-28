import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocalizedLocale, localizedCopy, supportedLocales } from "../../lib/localized-copy";

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export default async function LocalizedLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  const copy = localizedCopy[locale];

  return <div dir={copy.dir} lang={copy.lang}>{children}</div>;
}
