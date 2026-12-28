import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://shahzadedesign-netizen.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/blog/`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${siteUrl}/blog/choosing-reels/`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/blog/growth-cases-60-days/`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
