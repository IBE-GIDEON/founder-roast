import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { siteOrigin } from "@/lib/seo";
import { TEARDOWNS } from "@/lib/teardowns";
import { USE_CASES } from "@/lib/use-cases";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteOrigin().replace(/\/+$/, "");
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/examples`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/r/sample`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/for`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    ...TEARDOWNS.map((t) => ({
      url: `${base}/examples/${t.slug}`,
      lastModified: new Date(t.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...USE_CASES.map((u) => ({
      url: `${base}/for/${u.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...GUIDES.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: new Date(g.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
