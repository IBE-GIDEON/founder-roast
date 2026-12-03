import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

const PUBLIC_ALLOW = [
  "/",
  "/examples",
  "/for",
  "/guides",
  "/vs",
  "/tools",
  "/r/sample",
  "/terms",
  "/privacy",
  "/llms.txt",
  "/llms-full.txt",
  "/feed.xml",
  "/api/card/",
];

const PRIVATE_DISALLOW = ["/api/", "/roast"];

export default function robots(): MetadataRoute.Robots {
  const base = siteOrigin();
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
      // Explicitly welcome Google Search & major AI answer-engine crawlers on public pages.
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Applebot-Extended"],
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
