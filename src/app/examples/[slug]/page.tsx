import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, Flame, Sparkles, XCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { absoluteUrl, articleSchema, breadcrumbSchema } from "@/lib/seo";
import { PRICE_LABEL, scoreColor } from "@/lib/site";
import { getTeardown, TEARDOWNS } from "@/lib/teardowns";
import { SCORE_KEYS, SCORE_META, type ScoreKey } from "@/lib/types";

export const revalidate = 3600;

export function generateStaticParams() {
  return TEARDOWNS.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getTeardown(slug);
  if (!t) return { title: "Teardown not found" };

  const title = `${t.name} Landing Page Teardown (${t.overall}/100): Roast & Conversion Fixes`;
  const description = `${t.name} (${t.domain}) landing page audit: ${t.verdict}. Design ${t.scores.design.score}, Trust ${t.scores.trust.score}, Positioning ${t.scores.positioning.score}, Revenue ${t.scores.revenue.score} — plus 3 blind spots and a hero rewrite.`;
  const canonical = `/examples/${t.slug}`;

  return {
    title,
    description,
    keywords: [
      `${t.name.toLowerCase()} landing page`,
      `${t.name.toLowerCase()} landing page teardown`,
      `${t.name.toLowerCase()} homepage audit`,
      `${t.category.toLowerCase()} landing page examples`,
      "startup landing page roast",
      "SaaS conversion audit",
    ],
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonical),
      title: `${title} · Founder Roast`,
      description,
      publishedTime: t.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const SHORT_LABELS: Record<ScoreKey, string> = {
  design: "Design",
  trust: "Trust",
  positioning: "Positioning",
  revenue: "Revenue",
};

export default async function TeardownDetailPage({ params }: Props) {
  const { slug } = await params;
  const t = getTeardown(slug);
  if (!t) notFound();

  const related = TEARDOWNS.filter((x) => x.slug !== t.slug).slice(0, 3);
  const canonicalPath = `/examples/${t.slug}`;

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema({
              headline: `${t.name} Landing Page Teardown (${t.overall}/100): ${t.verdict}`,
              description: t.roast,
              path: canonicalPath,
              datePublished: t.publishedAt,
              image: absoluteUrl(`${canonicalPath}/opengraph-image`),
              keywords: [`${t.name} landing page teardown`, t.category, "landing page roast", "conversion optimization"],
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Examples", path: "/examples" },
              { name: `${t.name} teardown`, path: canonicalPath },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[980px] px-4 py-10 sm:px-6 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="text-faint">/</span>
          <Link href="/examples" className="hover:text-ink">
            Examples
          </Link>
          <span className="text-faint">/</span>
          <span className="font-medium text-ink">{t.name} landing page teardown</span>
        </nav>

        {/* Overview card */}
        <header className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
          <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(t.domain)}&sz=64`}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  decoding="async"
                  className="h-5 w-5 rounded border border-line bg-white p-0.5"
                  referrerPolicy="no-referrer"
                />
                <span className="font-semibold text-ink">{t.name}</span>
                <span className="font-mono text-[12px] text-faint">{t.domain}</span>
                <span className="rounded-md bg-[#f2f4f7] px-2 py-0.5 text-[11.5px] text-ink-2">{t.category}</span>
              </div>
              <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-display text-ink sm:text-[36px]">
                {t.name} landing page teardown: {t.verdict}
              </h1>
              <blockquote className="mt-4 border-l-2 border-ink pl-4 text-[15px] leading-relaxed text-ink-2">
                “{t.roast}”
              </blockquote>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={`/roast?url=${encodeURIComponent(`https://${t.domain}`)}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-3.5 text-[13px] font-medium text-white hover:bg-[#1f242c]"
                >
                  <Flame size={14} className="text-[#ff5a1f]" aria-hidden="true" /> Run live roast on {t.domain}
                </Link>
                <Link
                  href="/#roast"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-3.5 text-[13px] font-medium text-ink hover:bg-[#f7f8fa]"
                >
                  Roast your own URL free <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="flex shrink-0 flex-row items-center gap-4 border-t border-line pt-5 md:w-[168px] md:flex-col md:border-l md:border-t-0 md:pl-7 md:pt-0">
              <div className="text-left md:text-center">
                <p className="text-[54px] font-bold leading-none tabular-nums tracking-[-0.03em]" style={{ color: scoreColor(t.overall) }}>
                  {t.overall}
                </p>
                <p className="mt-1.5 text-[12px] text-faint">overall / 100</p>
              </div>
            </div>
          </div>

          {/* 4 sub-scores */}
          <div className="grid grid-cols-1 divide-y divide-line border-t border-line bg-[#fafbfc] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {SCORE_KEYS.map((k) => {
              const sc = t.scores[k];
              return (
                <div key={k} className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-faint">
                      {SHORT_LABELS[k]}
                    </span>
                    <span className="text-[22px] font-bold tabular-nums" style={{ color: scoreColor(sc.score) }}>
                      {sc.score}
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#e6e9ef]">
                    <div className="h-full" style={{ width: `${sc.score}%`, background: scoreColor(sc.score) }} />
                  </div>
                  <p className="mt-2.5 text-[12.5px] font-semibold text-ink">{sc.hook}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{sc.note}</p>
                </div>
              );
            })}
          </div>
        </header>

        {/* AI Search & Executive Summary Box */}
        <aside aria-label="Teardown quick summary" className="mt-8 rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-5">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Key Takeaways · {t.name} ({t.overall}/100)
          </p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-3 text-[13px]">
            <div>
              <dt className="font-semibold text-ink">Primary strength</dt>
              <dd className="mt-0.5 text-ink-2">{t.heroAnalysis.whatWorks[0]}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">#1 conversion blind spot</dt>
              <dd className="mt-0.5 text-ink-2">{t.blindSpots[0].title}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Highest-impact fix</dt>
              <dd className="mt-0.5 text-ink-2">{t.blindSpots[0].fix}</dd>
            </div>
          </dl>
        </aside>

        {/* Above-the-fold breakdown */}
        <section aria-labelledby="hero-breakdown" className="mt-10">
          <h2 id="hero-breakdown" className="text-[21px] font-semibold tracking-[-0.015em] text-ink">
            Above-the-fold analysis: what works vs. what leaks
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#067647]">What {t.name} nails</p>
              <ul className="mt-3 space-y-2.5">
                {t.heroAnalysis.whatWorks.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-2">
                    <CheckCircle2 size={15} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#b42318]">Where conversions leak</p>
              <ul className="mt-3 space-y-2.5">
                {t.heroAnalysis.whatLeaks.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-2">
                    <XCircle size={15} className="mt-[3px] shrink-0 text-[#f04438]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3 Blind spots */}
        <section aria-labelledby="blind-spots" className="mt-10">
          <div className="flex items-center gap-2">
            <Eye size={18} className="text-ink" aria-hidden="true" />
            <h2 id="blind-spots" className="text-[21px] font-semibold tracking-[-0.015em] text-ink">
              Top 3 conversion blind spots on {t.domain}
            </h2>
          </div>
          <ol className="mt-4 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
            {t.blindSpots.map((b, i) => (
              <li key={b.title} className="p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#b42318]">
                  Blind spot #0{i + 1}
                </p>
                <h3 className="mt-1 text-[16px] font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  <strong className="font-medium text-ink">Evidence:</strong> {b.evidence}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">
                  <strong className="font-medium text-ink">Recommended fix:</strong> {b.fix}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Before / After Hero Rewrite */}
        <section aria-labelledby="rewrite-heading" className="mt-10">
          <div className="flex items-center gap-2">
            <Sparkles size={17} className="text-[#2c5fa8]" aria-hidden="true" />
            <h2 id="rewrite-heading" className="text-[21px] font-semibold tracking-[-0.015em] text-ink">
              Before vs. after hero rewrite
            </h2>
          </div>
          <div className="mt-4 grid overflow-hidden rounded-lg border border-line bg-white md:grid-cols-2 md:divide-x md:divide-line">
            <div className="bg-[#fafbfc] p-6">
              <span className="inline-flex rounded bg-[#fef3f2] px-2 py-0.5 text-[11px] font-medium text-[#b42318] ring-1 ring-inset ring-[#fecdca]">
                Before · Current angle
              </span>
              <p className="mt-4 text-[20px] font-semibold leading-snug text-ink-2">“{t.rewrite.beforeHeadline}”</p>
            </div>
            <div className="p-6">
              <span className="inline-flex rounded bg-[#ecfdf3] px-2 py-0.5 text-[11px] font-medium text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                After · Sharper conversion angle
              </span>
              <p className="mt-4 text-[21px] font-semibold leading-snug text-ink">{t.rewrite.afterHeadline}</p>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{t.rewrite.afterSubheadline}</p>
              <span className="mt-4 inline-flex rounded-md bg-ink px-3.5 py-1.5 text-[12.5px] font-medium text-white">
                {t.rewrite.afterCta}
              </span>
            </div>
          </div>
        </section>

        {/* Takeaways */}
        <section aria-labelledby="takeaways" className="mt-10 rounded-lg border border-line bg-white p-6">
          <h2 id="takeaways" className="text-[19px] font-semibold tracking-[-0.015em] text-ink">
            4 lessons founders can steal from {t.name}&apos;s landing page
          </h2>
          <ul className="mt-4 space-y-2.5">
            {t.takeaways.map((tip, i) => (
              <li key={tip} className="flex gap-3 text-[14px] leading-relaxed text-ink-2">
                <span className="font-mono text-[12.5px] font-semibold text-[#2c5fa8]">0{i + 1}</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-[13px]">
            <Link href={`/for/${t.relatedUseCaseSlug}`} className="font-medium text-[#2c5fa8] hover:underline">
              Explore {SCORE_META.positioning.label.toLowerCase()} tips for this category →
            </Link>
            <Link href={`/guides/${t.relatedGuideSlug}`} className="font-medium text-ink hover:underline">
              Read the matching conversion playbook →
            </Link>
          </div>
        </section>

        {/* Inline Roast Form CTA */}
        <section aria-labelledby="roast-yours" className="sky-card mt-12 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 id="roast-yours" className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            How does your landing page stack up against {t.name}?
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Paste your URL for a free score, all 5 sub-score hooks, Blind Spot #1, and a live competitor teardown in 45 seconds. Full report &amp; rewrite: {PRICE_LABEL} one-time.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" />
          </div>
        </section>

        {/* Related teardowns */}
        <section aria-labelledby="related-teardowns" className="mt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 id="related-teardowns" className="text-[18px] font-semibold text-ink">
              More startup landing page teardowns
            </h2>
            <Link href="/examples" className="inline-flex items-center gap-1 text-[13px] font-medium text-muted hover:text-ink">
              <ArrowLeft size={13} aria-hidden="true" /> All examples
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/examples/${r.slug}`}
                className="group rounded-lg border border-line bg-white p-4 transition-colors hover:border-ink/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-ink group-hover:underline">{r.name}</span>
                  <span className="text-[17px] font-bold tabular-nums" style={{ color: scoreColor(r.overall) }}>
                    {r.overall}/100
                  </span>
                </div>
                <p className="mt-0.5 text-[11.5px] text-faint">{r.category}</p>
                <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-muted">{r.verdict}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
