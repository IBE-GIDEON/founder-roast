import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

const PUBLIC_ALLOW = [
  "/",
  "/startup-idea-validation",
  "/roast-my-startup",
  "/startup-landing-page-review",
  "/saas-feedback-tool",
  "/startup-launch-preparation",
  "/founder-tools",
  "/startup-growth-tools",
  "/startup-roast",
  "/startup-feedback",
  "/launch-checklist",
  "/examples",
  "/for",
  "/guides",
  "/vs",
  "/tools",
  "/r/sample",
  "/about",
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
      // Explicitly welcome Google Search, Bing/Copilot & major AI answer-engine crawlers on public pages.
      {
        userAgent: [
          "Googlebot",
          "Google-Extended",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
