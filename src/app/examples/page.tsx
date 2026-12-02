import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Eye, Flame, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { findCachedReport } from "@/lib/reports";
import { PRICE_LABEL, scoreColor } from "@/lib/site";
import { SCORE_KEYS, type ScoreKey } from "@/lib/types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Example startup landing page roasts & teardowns",
  description:
    "Browse real landing page teardowns of recognizable startups — overall scores, Design/Trust/Positioning/Revenue breakdowns, #1 blind spots, and rewritten hero copy.",
  alternates: { canonical: "/examples" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Example startup landing page roasts · Founder Roast",
    description:
      "Inspect real landing page roasts and conversion teardowns before running your own startup URL.",
  },
};

interface CuratedExample {
  name: string;
  domain: string;
  category: string;
  overall: number;
  verdict: string;
  roast: string;
  scores: Record<ScoreKey, number>;
  blindSpotTitle: string;
  blindSpotFix: string;
  featuredHref?: string;
  featuredLabel?: string;
}

const FEATURED_SAMPLE: CuratedExample = {
  name: "RelayNote",
  domain: "relaynote.io",
  category: "AI sales meeting notes",
  overall: 58,
  verdict: "Priced like Gong, reads like a beta",
  roast:
    "Your hero says 'The future of productivity' while Fathom gives away unlimited notes for free — nobody books a 30-minute demo to decode your headline.",
  scores: { design: 71, trust: 44, positioning: 52, revenue: 68 },
  blindSpotTitle: "Your real differentiator is buried in section five",
  blindSpotFix:
    "Promote zero-click HubSpot & Salesforce MEDDIC writeback into the H1 and replace the abstract hero gradient with a 10-second live CRM sync loop.",
  featuredHref: "/r/sample",
  featuredLabel: "Inspect full unlocked report",
};

const CURATED_STARTUPS: CuratedExample[] = [
  {
    name: "Linear",
    domain: "linear.app",
    category: "Issue tracking & product ops",
    overall: 86,
    verdict: "World-class craft, quiet on switching cost",
    roast:
      "Everyone already believes Linear is faster than Jira — your homepage still makes an engineering VP hunt for how painful migrating 40,000 Jira tickets actually is.",
    scores: { design: 95, trust: 88, positioning: 84, revenue: 77 },
    blindSpotTitle: "Migration from Jira is treated like an afterthought",
    blindSpotFix:
      "Surface your one-click Jira & GitHub importer plus median migration time directly under the hero CTA for larger engineering orgs.",
  },
  {
    name: "PostHog",
    domain: "posthog.com",
    category: "Developer product analytics",
    overall: 82,
    verdict: "Unbeatable developer voice, crowded first screen",
    roast:
      "Shipping 10 products in one OS is your superpower, but pitching analytics, replay, flags, surveys, and a warehouse in the same fold makes first-timers guess where to start.",
    scores: { design: 76, trust: 89, positioning: 81, revenue: 84 },
    blindSpotTitle: "Multi-product breadth blurs the fastest first wedge",
    blindSpotFix:
      "Give skeptical evaluators one obvious 3-minute starting path ('Start with Product Analytics + Session Replay free') before unveiling the full 10-tool suite.",
  },
  {
    name: "Cal.com",
    domain: "cal.com",
    category: "Open-source scheduling",
    overall: 79,
    verdict: "Open-source edge muted behind Calendly framing",
    roast:
      "You beat Calendly on self-hosting, white-labeling, and API embeds — yet the hero opens like a general calendar link app instead of owning infrastructure for product teams.",
    scores: { design: 84, trust: 82, positioning: 74, revenue: 78 },
    blindSpotTitle: "Your biggest moat (embeddable scheduling) shares equal weight with solo links",
    blindSpotFix:
      "Split the hero clearly between individual scheduling and embedded platform infrastructure so technical buyers immediately see why you beat Calendly.",
  },
  {
    name: "Resend",
    domain: "resend.com",
    category: "Email API for developers",
    overall: 85,
    verdict: "Razor-sharp DX pitch, light on deliverability proof",
    roast:
      "'Email for developers' nails the 5-second test against SendGrid, but teams migrating production auth emails want inbox-placement numbers, not just sleek dark-mode code blocks.",
    scores: { design: 93, trust: 78, positioning: 90, revenue: 79 },
    blindSpotTitle: "Deliverability benchmarks sit below the aesthetic flex",
    blindSpotFix:
      "Pair the React Email snippet with concrete deliverability stats (inbox placement, p95 send latency, and SOC 2 / GDPR badges) right above the fold.",
  },
  {
    name: "Loom",
    domain: "loom.com",
    category: "Async video messaging",
    overall: 71,
    verdict: "Category-defining verb wrapped in enterprise buzzwords",
    roast:
      "Your hero says 'One video is worth a thousand words' while Tella and Screen Studio steal creators with crisp 4K product demos — show the instant 1-click link loop instead of AI fluff.",
    scores: { design: 78, trust: 84, positioning: 63, revenue: 65 },
    blindSpotTitle: "AI meeting add-ons dilute the instant screen-record promise",
    blindSpotFix:
      "Anchor the hero around recording and sharing a link in 15 seconds, and clearly state the free-tier 25-video cap upfront instead of surprising users mid-workflow.",
  },
];

const SHORT_LABELS: Record<ScoreKey, string> = {
  design: "Design",
  trust: "Trust",
  positioning: "Positioning",
  revenue: "Revenue",
};

export default async function ExamplesPage() {
  // If any curated startup already has a live public roast cached in KV, link directly to it.
  const resolved = await Promise.all(
    CURATED_STARTUPS.map(async (item) => {
      try {
        const cached = await findCachedReport(new URL(`https://${item.domain}/`));
        if (cached && cached.mode === "ai") {
          return {
            ...item,
            overall: cached.overall,
            verdict: cached.verdict,
            roast: cached.roast,
            scores: {
              design: cached.scores.design.score,
              trust: cached.scores.trust.score,
              positioning: cached.scores.positioning.score,
              revenue: cached.scores.revenue.score,
            },
            blindSpotTitle: cached.blindSpots[0]?.title || item.blindSpotTitle,
            blindSpotFix: cached.blindSpots[0]?.fix || item.blindSpotFix,
            liveReportId: cached.id,
          };
        }
      } catch {}
      return { ...item, liveReportId: null as string | null };
    }),
  );

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 sm:py-16">
        {/* Header */}
        <header className="max-w-[700px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-ink-2">
            <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> Public roast gallery
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Real startup landing page roasts
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            See how Founder Roast scores real pages on design, trust, positioning, and revenue — and surfaces the exact blind spots founders stop noticing.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/#roast"
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-ink px-4 text-[13.5px] font-medium text-white hover:bg-[#1f242c]"
            >
              Roast my startup free <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              href="/r/sample"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-line bg-white px-4 text-[13.5px] font-medium text-ink hover:bg-[#f7f8fa]"
            >
              <Sparkles size={14} className="text-[#2c5fa8]" aria-hidden="true" /> Inspect full unlocked sample
            </Link>
          </div>
        </header>

        {/* Featured full unlocked sample */}
        <section aria-labelledby="featured-sample-heading" className="mt-10">
          <div className="overflow-hidden rounded-xl border border-[#cfe0f7] bg-white shadow-[0_12px_32px_-20px_rgba(30,70,140,0.22)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-[#f5f9ff] px-6 py-3">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1d3f73]">
                <Sparkles size={13} aria-hidden="true" /> Featured complete unlocked report (all 9 sections open)
              </span>
              <span className="font-mono text-[12px] text-[#2c5fa8]">/r/sample</span>
            </div>
            <div className="grid gap-6 p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                  <span className="font-semibold text-ink">{FEATURED_SAMPLE.name}</span>
                  <span className="font-mono text-[12px] text-faint">{FEATURED_SAMPLE.domain}</span>
                  <span className="rounded-md bg-[#f2f4f7] px-2 py-0.5 text-[11.5px] text-ink-2">{FEATURED_SAMPLE.category}</span>
                </div>
                <h2 id="featured-sample-heading" className="mt-2.5 text-[22px] font-semibold leading-tight tracking-display text-ink sm:text-[26px]">
                  {FEATURED_SAMPLE.verdict}
                </h2>
                <blockquote className="mt-3 border-l-2 border-ink pl-3.5 text-[14.5px] leading-relaxed text-ink-2">
                  “{FEATURED_SAMPLE.roast}”
                </blockquote>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SCORE_KEYS.map((k) => (
                    <span key={k} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-[#fafbfc] px-2.5 py-1 text-[12px]">
                      <span className="text-muted">{SHORT_LABELS[k]}</span>
                      <strong className="tabular-nums" style={{ color: scoreColor(FEATURED_SAMPLE.scores[k]) }}>
                        {FEATURED_SAMPLE.scores[k]}
                      </strong>
                    </span>
                  ))}
                </div>
                <div className="mt-4 rounded-md border border-line bg-[#fafbfc] px-4 py-3">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">
                    <Eye size={12} aria-hidden="true" /> Blind spot #01
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-ink">{FEATURED_SAMPLE.blindSpotTitle}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{FEATURED_SAMPLE.blindSpotFix}</p>
                </div>
              </div>
              <div className="flex flex-row items-center justify-between gap-4 border-t border-line pt-5 lg:flex-col lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                <div className="text-left lg:text-center">
                  <p className="text-[48px] font-bold leading-none tabular-nums tracking-[-0.03em]" style={{ color: scoreColor(FEATURED_SAMPLE.overall) }}>
                    {FEATURED_SAMPLE.overall}
                  </p>
                  <p className="mt-1 text-[12px] text-faint">overall / 100</p>
                </div>
                <Link
                  href="/r/sample"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-ink px-4 text-[13px] font-medium text-white hover:bg-[#1f242c]"
                >
                  {FEATURED_SAMPLE.featuredLabel} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Curated startup teardowns */}
        <section aria-labelledby="curated-heading" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="curated-heading" className="text-[20px] font-semibold tracking-[-0.015em] text-ink">
                Curated startup teardowns
              </h2>
              <p className="mt-1 text-[13.5px] text-muted">
                Even category leaders leave conversion leaks on the table. Click any startup to view or run its live roast.
              </p>
            </div>
            <span className="font-mono text-[12px] text-faint">{resolved.length + 1} examples</span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {resolved.map((ex) => {
              const href = ex.liveReportId ? `/r/${ex.liveReportId}` : `/roast?url=${encodeURIComponent(`https://${ex.domain}`)}`;
              const ctaLabel = ex.liveReportId ? "Open live roast" : "Run live roast";
              return (
                <article key={ex.domain} className="flex flex-col justify-between overflow-hidden rounded-lg border border-line bg-white">
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(ex.domain)}&sz=64`}
                          alt=""
                          width={24}
                          height={24}
                          className="h-6 w-6 shrink-0 rounded border border-line bg-white object-contain p-0.5"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <h3 className="text-[15.5px] font-semibold text-ink">{ex.name}</h3>
                            <span className="font-mono text-[12px] text-faint">{ex.domain}</span>
                          </div>
                          <p className="text-[12px] text-muted">{ex.category}</p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="text-[28px] font-bold leading-none tabular-nums tracking-[-0.02em]" style={{ color: scoreColor(ex.overall) }}>
                          {ex.overall}
                        </span>
                        <span className="block text-[11px] text-faint">/100</span>
                      </div>
                    </div>

                    <p className="mt-4 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">{ex.verdict}</p>
                    <blockquote className="mt-2.5 border-l-2 border-line pl-3 text-[13.5px] leading-relaxed text-ink-2">
                      “{ex.roast}”
                    </blockquote>

                    <dl className="mt-4 grid grid-cols-4 gap-2">
                      {SCORE_KEYS.map((k) => (
                        <div key={k} className="rounded-md border border-line bg-[#fafbfc] px-2.5 py-2 text-center">
                          <dt className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-faint">{SHORT_LABELS[k]}</dt>
                          <dd className="mt-0.5 text-[15px] font-semibold tabular-nums" style={{ color: scoreColor(ex.scores[k]) }}>
                            {ex.scores[k]}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-4 rounded-md border border-line bg-[#fffbfa] px-3.5 py-3">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#b42318]">Blind spot #01</p>
                      <p className="mt-0.5 text-[13px] font-semibold text-ink">{ex.blindSpotTitle}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{ex.blindSpotFix}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-[#fafbfc] px-5 py-3">
                    <a
                      href={`https://${ex.domain}`}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1 text-[12px] text-faint hover:text-ink"
                    >
                      Visit {ex.domain} <ExternalLink size={11} aria-hidden="true" />
                    </a>
                    <div className="flex items-center gap-3">
                      <Link href="/r/sample" className="text-[12.5px] text-muted hover:text-ink">
                        Sample report
                      </Link>
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink hover:underline"
                      >
                        {ctaLabel} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-14 flex flex-col items-start justify-between gap-5 rounded-xl bg-ink px-6 py-7 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-[20px] font-semibold tracking-[-0.015em]">Ready to see what your landing page is hiding?</h2>
            <p className="mt-1 text-[13.5px] text-white/65">
              Free overall score, sub-score diagnosis, and Blind Spot #1 in 45 seconds. Unlock the complete teardown + AI fix prompt for {PRICE_LABEL} one-time.
            </p>
          </div>
          <Link
            href="/#roast"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-white px-4 text-[13.5px] font-medium text-ink hover:bg-white/90"
          >
            Roast my startup <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
