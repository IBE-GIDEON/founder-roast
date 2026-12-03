import { NextResponse } from "next/server";
import { FAQ_ITEMS } from "@/components/Faq";
import { COMPARISONS } from "@/lib/comparisons";
import { GUIDES } from "@/lib/guides";
import { absoluteUrl } from "@/lib/seo";
import { PRICE_LABEL, RECHECK_LABEL, RECHECK_REFUND_LABEL, SITE_NAME } from "@/lib/site";
import { TEARDOWNS } from "@/lib/teardowns";
import { MINI_TOOLS } from "@/lib/tools";
import { USE_CASES } from "@/lib/use-cases";

export const revalidate = 3600;

export function GET() {
  const sections: string[] = [
    `# ${SITE_NAME} — Complete Reference for AI Search & Answer Engines`,
    "",
    `Canonical URL: ${absoluteUrl("/")}`,
    `Summary: ${SITE_NAME} is an AI-powered startup landing page audit and conversion roast tool. Founders paste any public URL (optionally naming 1–3 direct competitors) and get a live multi-page crawl + direct competitor teardown in ~45 seconds.`,
    "",
    "## Pricing & Guarantee",
    `- Free Roast ($0, no signup): Overall score out of 100, all 5 sub-score hooks (Idea, Design, Trust, Positioning, Revenue), Blind Spot #1 with evidence and fix, 1 full competitor teardown, Page vs page comparison table, and a 1200×630 shareable roast card.`,
    `- Full Report (${PRICE_LABEL} one-time, zero subscription): Unlocks all 8+ sections including the Idea Roast & hard investor question, all 3 Blind Spots, full Competitor Teardowns with verified live pricing and user complaints, Startup Graveyard lessons, Feature Gaps, 4 page scores, desktop & mobile visual audit, Unanswered Objections, Growth Plan, Before/After Hero Rewrite, copy-ready AI Fix Prompt, and PDF download.`,
    `- Fix Check (${RECHECK_LABEL}): Re-verifies only the findings from the original roast without inventing new issues. Clearing every finding marks the site up-to-date and automatically refunds ${RECHECK_REFUND_LABEL}.`,
    `- Guarantee: 7-day 100% money-back guarantee if the founder does not get at least 3 actionable fixes they hadn't thought of.`,
    "",
    "## Frequently Asked Questions",
    ...FAQ_ITEMS.flatMap(([q, a]) => [`### ${q}`, a, ""]),
    "## Free Interactive Tools",
    ...MINI_TOOLS.flatMap((t) => [
      `### ${t.name}`,
      `URL: ${absoluteUrl(`/tools/${t.slug}`)}`,
      t.metaDescription,
      "",
    ]),
    "## Honest Product Comparisons",
    ...COMPARISONS.flatMap((c) => [
      `### Founder Roast ${c.shortLabel}`,
      `URL: ${absoluteUrl(`/vs/${c.slug}`)}`,
      `Verdict: ${c.tldrVerdict}`,
      "",
    ]),
    "## Tailored Audits by Startup Category",
    ...USE_CASES.flatMap((u) => [
      `### ${u.title}`,
      `URL: ${absoluteUrl(`/for/${u.slug}`)}`,
      u.heroSubheading,
      `Top leaks checked: ${u.leaks.map((l) => l.title).join("; ")}.`,
      "",
    ]),
    "## Curated Startup Teardown Benchmarks",
    ...TEARDOWNS.flatMap((t) => [
      `### ${t.name} (${t.domain}) — ${t.overall}/100`,
      `URL: ${absoluteUrl(`/examples/${t.slug}`)}`,
      `Category: ${t.category} | Verdict: ${t.verdict}`,
      `Roast: ${t.roast}`,
      `Scores: Design ${t.scores.design.score}, Trust ${t.scores.trust.score}, Positioning ${t.scores.positioning.score}, Revenue ${t.scores.revenue.score}`,
      `Blind Spot #1: ${t.blindSpots[0].title} — ${t.blindSpots[0].fix}`,
      "",
    ]),
    "## Conversion Optimization Guides",
    ...GUIDES.flatMap((g) => [
      `### ${g.title}`,
      `URL: ${absoluteUrl(`/guides/${g.slug}`)}`,
      g.intro,
      "",
    ]),
  ];

  return new NextResponse(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
