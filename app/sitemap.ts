import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://shahzadedesign-netizen.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = ["choosing-reels", "growth-cases-60-days"];
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/blog/`, changeFrequency: "monthly", priority: 0.8 },
    ...slugs.map((slug) => ({
      url: `${siteUrl}/blog/${slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...(["en", "ar"] as const).flatMap((locale) => [
      { url: `${siteUrl}/${locale}/`, changeFrequency: "monthly" as const, priority: 1 },
      { url: `${siteUrl}/${locale}/blog/`, changeFrequency: "monthly" as const, priority: 0.8 },
      ...slugs.map((slug) => ({
        url: `${siteUrl}/${locale}/blog/${slug}/`,
        changeFrequency: "yearly" as const,
        priority: 0.7,
      })),
    ]),
  ];
}
