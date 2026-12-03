import { NextResponse } from "next/server";
import { COMPARISONS } from "@/lib/comparisons";
import { GUIDES } from "@/lib/guides";
import { FEEDBACK_CATEGORIES, INDUSTRY_ROASTS, LAUNCH_CHECKLISTS } from "@/lib/programmatic";
import { absoluteUrl } from "@/lib/seo";
import { SEO_PILLAR_PAGES } from "@/lib/seo-pages";
import {
  FOUNDER_NAME,
  FOUNDER_ROLE,
  FOUNDER_URL,
  FOUNDER_X_HANDLE,
  FOUNDER_X_URL,
  PRICE_LABEL,
  RECHECK_LABEL,
  RECHECK_REFUND_LABEL,
  SITE_NAME,
} from "@/lib/site";
import { TEARDOWNS } from "@/lib/teardowns";
import { MINI_TOOLS } from "@/lib/tools";
import { USE_CASES } from "@/lib/use-cases";

export const revalidate = 3600;

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    "> Brutally honest, evidence-backed AI landing page roasts, startup idea validation, and conversion audits in ~45 seconds. Crawls your homepage, /pricing, /features, and /about pages alongside your live direct competitors to deliver scores, blind spots, Page vs page matrices, rewritten hero copy, and an AI Fix Prompt.",
    "",
    "## Founder & Creator",
    `- Founder: ${FOUNDER_NAME} (${FOUNDER_ROLE})`,
    `- Portfolio: ${FOUNDER_URL}`,
    `- X / Twitter: ${FOUNDER_X_URL} (@${FOUNDER_X_HANDLE})`,
    `- About Page: ${absoluteUrl("/about")}`,
    "",
    "## Product Overview",
    `- Homepage & Free Roast: ${absoluteUrl("/")}`,
    `- Free Tier: Overall score (/100), all 5 sub-score hooks (Idea, Design, Trust, Positioning, Revenue), Blind Spot #1 with evidence & fix, 1 full competitor teardown, Page vs page table, and shareable roast card — no signup required.`,
    `- Full Report (${PRICE_LABEL} one-time, no subscription, 7-day money-back guarantee): Idea roast + hard investor question, all 3 blind spots, full competitor teardowns + real user complaints, startup graveyard lessons, feature gaps, 4 page scores + visual audit, buyer objections, growth plan, Before/After hero rewrite, AI Fix Prompt, and downloadable PDF.`,
    `- Fix Check (${RECHECK_LABEL}): Re-checks only original findings after you ship improvements; refunds ${RECHECK_REFUND_LABEL} automatically when every finding is cleared.`,
    `- Complete Unlocked Sample Report (RelayNote): ${absoluteUrl("/r/sample")}`,
    "",
    "## Core Founder Solutions",
    ...SEO_PILLAR_PAGES.map((p) => `- [${p.label}](${absoluteUrl(`/${p.slug}`)}): ${p.metaDescription}`),
    `- [Startup Feedback Hub](${absoluteUrl("/startup-feedback")}): Instant, evidence-backed startup feedback across landing pages, MVPs, pricing, positioning, and startup ideas.`,
    "",
    "## Free Interactive CRO, SEO & Launch Tools",
    ...MINI_TOOLS.map((t) => `- [${t.name}](${absoluteUrl(`/tools/${t.slug}`)}): ${t.metaDescription}`),
    ...LAUNCH_CHECKLISTS.map((l) => `- [${l.name}](${absoluteUrl(`/launch-checklist/${l.slug}`)}): ${l.metaDescription}`),
    "",
    "## Industry Startup Roasts",
    ...INDUSTRY_ROASTS.map((i) => `- [${i.name} Roast](${absoluteUrl(`/startup-roast/${i.slug}`)}): ${i.buyerPsychology}`),
    "",
    "## Startup Feedback by Category",
    ...FEEDBACK_CATEGORIES.map((c) => `- [${c.name}](${absoluteUrl(`/startup-feedback/${c.slug}`)}): ${c.metaDescription}`),
    "",
    "## Honest Comparisons",
    ...COMPARISONS.map((c) => `- [Founder Roast ${c.shortLabel}](${absoluteUrl(`/vs/${c.slug}`)}): ${c.tldrVerdict}`),
    "",
    "## Startup Audit Playbooks by Vertical",
    ...USE_CASES.map((u) => `- [${u.title}](${absoluteUrl(`/for/${u.slug}`)}): ${u.metaDescription}`),
    "",
    "## Conversion Optimization Guides",
    ...GUIDES.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.metaDescription}`),
    "",
    "## Curated Startup Landing Page Teardowns",
    ...TEARDOWNS.map((t) => `- [${t.name} (${t.overall}/100)](${absoluteUrl(`/examples/${t.slug}`)}): ${t.verdict}`),
    "",
    "## Feeds & Full Context",
    `- Full AI Context Document: ${absoluteUrl("/llms-full.txt")}`,
    `- RSS Feed: ${absoluteUrl("/feed.xml")}`,
    `- XML Sitemap: ${absoluteUrl("/sitemap.xml")}`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
