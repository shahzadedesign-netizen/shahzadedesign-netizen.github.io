const siteUrl = "https://shahzadedesign-netizen.github.io";

export function organizationStructuredData(name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name,
    url: `${siteUrl}/`,
    sameAs: ["https://www.instagram.com/reezinsta/"],
  };
}

export function articleStructuredData({
  headline,
  description,
  url,
  language,
}: {
  headline: string;
  description: string;
  url: string;
  language: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    inLanguage: language,
    mainEntityOfPage: url,
  };
}

export function breadcrumbStructuredData(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
}
