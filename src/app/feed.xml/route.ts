import { NextResponse } from "next/server";
import { COMPARISONS } from "@/lib/comparisons";
import { GUIDES } from "@/lib/guides";
import { FEEDBACK_CATEGORIES, INDUSTRY_ROASTS, LAUNCH_CHECKLISTS } from "@/lib/programmatic";
import { absoluteUrl } from "@/lib/seo";
import { SEO_PILLAR_PAGES } from "@/lib/seo-pages";
import { SITE_NAME } from "@/lib/site";
import { TEARDOWNS } from "@/lib/teardowns";
import { MINI_TOOLS } from "@/lib/tools";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const feedUrl = absoluteUrl("/feed.xml");
  const homeUrl = absoluteUrl("/");

  const items: { title: string; link: string; description: string; pubDate: string; category: string }[] = [
    ...SEO_PILLAR_PAGES.map((p) => ({
      title: p.h1,
      link: absoluteUrl(`/${p.slug}`),
      description: p.metaDescription,
      pubDate: new Date(p.publishedAt).toUTCString(),
      category: "Founder Guides",
    })),
    ...LAUNCH_CHECKLISTS.map((l) => ({
      title: l.name,
      link: absoluteUrl(`/launch-checklist/${l.slug}`),
      description: l.metaDescription,
      pubDate: new Date(l.publishedAt).toUTCString(),
      category: "Launch Checklists",
    })),
    ...INDUSTRY_ROASTS.map((i) => ({
      title: `${i.name}: AI Startup Landing Page Roast`,
      link: absoluteUrl(`/startup-roast/${i.slug}`),
      description: i.metaDescription,
      pubDate: new Date(i.publishedAt).toUTCString(),
      category: "Industry Roasts",
    })),
    ...FEEDBACK_CATEGORIES.map((c) => ({
      title: c.name,
      link: absoluteUrl(`/startup-feedback/${c.slug}`),
      description: c.metaDescription,
      pubDate: new Date(c.publishedAt).toUTCString(),
      category: "Startup Feedback",
    })),
    ...TEARDOWNS.map((t) => ({
      title: `${t.name} Landing Page Teardown (${t.overall}/100): ${t.verdict}`,
      link: absoluteUrl(`/examples/${t.slug}`),
      description: `${t.roast} Blind Spot #1: ${t.blindSpots[0].title}.`,
      pubDate: new Date(t.publishedAt).toUTCString(),
      category: "Teardowns",
    })),
    ...GUIDES.map((g) => ({
      title: g.title,
      link: absoluteUrl(`/guides/${g.slug}`),
      description: g.metaDescription,
      pubDate: new Date(g.publishedAt).toUTCString(),
      category: g.category,
    })),
    ...COMPARISONS.map((c) => ({
      title: c.heroHeading,
      link: absoluteUrl(`/vs/${c.slug}`),
      description: c.tldrVerdict,
      pubDate: new Date(c.publishedAt).toUTCString(),
      category: "Comparisons",
    })),
    ...MINI_TOOLS.map((t) => ({
      title: t.name,
      link: absoluteUrl(`/tools/${t.slug}`),
      description: t.metaDescription,
      pubDate: new Date("2026-12-02").toUTCString(),
      category: "Free Tools",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} — Startup Landing Page Teardowns, Checklists & CRO Guides`)}</title>
    <link>${escapeXml(homeUrl)}</link>
    <description>${escapeXml("Startup landing page roasts, conversion teardowns, interactive launch checklists, honest tool comparisons, and free CRO calculators from Founder Roast.")}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${item.pubDate}</pubDate>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
