import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { UPDATED, absolute } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), lastModified: UPDATED, changeFrequency: "weekly", priority: 1 },
    ...GUIDES.map((g) => ({
      url: absolute(`/${g.slug}`),
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: g.slug === "solana-portfolio-rebalancing" ? 0.9 : 0.8,
    })),
  ];
}
