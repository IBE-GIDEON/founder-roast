import { NextResponse } from "next/server";
import { COMPARISONS } from "@/lib/comparisons";
import { GUIDES } from "@/lib/guides";
import { absoluteUrl } from "@/lib/seo";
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
    <title>${escapeXml(`${SITE_NAME} — Startup Landing Page Teardowns & CRO Guides`)}</title>
    <link>${escapeXml(homeUrl)}</link>
    <description>${escapeXml("Startup landing page roasts, conversion teardowns, honest tool comparisons, and free CRO calculators from Founder Roast.")}</description>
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
