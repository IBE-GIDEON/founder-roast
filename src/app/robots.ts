import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const base = siteOrigin().replace(/\/+$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/examples", "/for", "/guides", "/r/sample", "/terms", "/privacy", "/api/card/"],
      disallow: ["/api/", "/roast"],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
