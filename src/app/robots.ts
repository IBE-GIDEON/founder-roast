import type { MetadataRoute } from "next";
import { configuredSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = configuredSiteUrl() || "https://founderroast.com";
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/examples", "/r/sample", "/terms", "/privacy"],
      disallow: ["/api/", "/roast"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
