import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, Flame, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { getIndustryRoast, INDUSTRY_ROASTS } from "@/lib/programmatic";
import { absoluteUrl, articleSchema, breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import { PRICE_LABEL, scoreColor } from "@/lib/site";
import { getTeardown } from "@/lib/teardowns";

export const revalidate = 3600;

export function generateStaticParams() {
  return INDUSTRY_ROASTS.map((i) => ({ industry: i.slug }));
}

type Props = { params: Promise<{ industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const item = getIndustryRoast(industry);
  if (!item) return { title: "Industry roast not found" };
  const canonical = `/startup-roast/${item.slug}`;
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    keywords: item.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonical),
      title: `${item.metaTitle} · Founder Roast`,
      description: item.metaDescription,
      publishedTime: item.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: item.metaTitle,
      description: item.metaDescription,
    },
  };
}

export default async function IndustryRoastDetailPage({ params }: Props) {
  const { industry } = await params;
  const item = getIndustryRoast(industry);
  if (!item) notFound();

  const canonicalPath = `/startup-roast/${item.slug}`;
  const teardowns = item.relatedTeardowns.map(getTeardown).filter((x): x is NonNullable<typeof x> => !!x);
  const others = INDUSTRY_ROASTS.filter((x) => x.slug !== item.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareAppSchema({
              name: `${item.shortName} Startup Roast · Founder Roast`,
              description: item.metaDescription,
              url: absoluteUrl(canonicalPath),
              screenshot: absoluteUrl(`${canonicalPath}/opengraph-image`),
            }),
            articleSchema({
              headline: `${item.name}: AI Startup Landing Page Roast`,
              description: item.metaDescription,
              path: canonicalPath,
              datePublished: item.publishedAt,
              image: absoluteUrl(`${canonicalPath}/opengraph-image`),
              keywords: item.keywords,
            }),
            faqPageSchema(item.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Startup roasts", path: "/startup-roast" },
              { name: item.shortName, path: canonicalPath },
            ]),
          ],
        }}
      />

      <div className="relative">
        <div className="absolute inset-x-0 top-0 z-20">
          <Nav />
        </div>
        <section className="sky-hero relative overflow-hidden pt-16">
          <div className="relative z-10 mx-auto max-w-[760px] px-4 pb-16 pt-10 text-center sm:pb-20 sm:pt-14">
            <nav aria-label="Breadcrumb" className="flex justify-center gap-2 text-[12px] text-ink/60">
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
              <span>/</span>
              <Link href="/startup-roast" className="hover:text-ink">
                Startup roasts
              </Link>
              <span>/</span>
              <span className="font-medium text-ink">{item.shortName}</span>
            </nav>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink shadow-sm">
              <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> Built for {item.name}
            </span>
            <h1 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-display text-ink sm:text-[46px]">
              AI landing page roast for {item.name}
            </h1>
            <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-ink/70 sm:text-[16.5px]">
              {item.buyerPsychology}
            </p>
            <div className="mx-auto mt-7 max-w-[600px]">
              <RoastForm source={`industry_${item.slug}`} />
            </div>
          </div>
        </section>
      </div>

      <main id="main-content" className="mx-auto max-w-[980px] space-y-12 px-4 py-12 sm:px-6 sm:py-16">
        {/* AI Quick Summary */}
        <aside aria-label="Quick summary" className="rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-6">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Key Summary · {item.shortName} Conversion Benchmarks
          </p>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-2">{item.aiSummary}</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {item.benchmarks.map((b) => (
              <div key={b.label} className="rounded-lg border border-line bg-white p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-faint">{b.label}</dt>
                <dd className="mt-1 text-[13.5px] font-semibold text-ink">{b.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        {/* Top 3 Industry Blind Spots */}
        <section aria-labelledby="industry-blind-spots">
          <h2 id="industry-blind-spots" className="text-[24px] font-semibold tracking-display text-ink sm:text-[28px]">
            Top 3 landing page blind spots in {item.shortName}
          </h2>
          <ol className="mt-5 space-y-4">
            {item.blindSpots.map((bs, idx) => (
              <li key={bs.title} className="rounded-xl border border-line bg-white p-5 sm:p-6">
                <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#b42318]">
                  <AlertTriangle size={13} aria-hidden="true" /> Blind Spot #0{idx + 1}
                </p>
                <h3 className="mt-1.5 text-[17px] font-semibold text-ink">{bs.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  <strong className="font-medium text-ink">Why it leaks signups:</strong> {bs.whyItHurts}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
                  <strong className="font-medium text-ink">How to fix it:</strong> {bs.fix}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Before / After Hero Upgrade */}
        <section aria-labelledby="industry-rewrite">
          <h2 id="industry-rewrite" className="text-[22px] font-semibold tracking-display text-ink">
            {item.shortName} before vs. after hero rewrite
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white">
            <div className="grid md:grid-cols-2 md:divide-x md:divide-line">
              <div className="bg-[#fafbfc] p-5">
                <span className="inline-flex rounded bg-[#fef3f2] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#b42318]">
                  Before · Generic
                </span>
                <p className="mt-2.5 text-[16px] text-muted">“{item.beforeAfter.before}”</p>
              </div>
              <div className="border-t border-line p-5 md:border-t-0">
                <span className="inline-flex rounded bg-[#ecfdf3] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#067647]">
                  After · High-converting
                </span>
                <p className="mt-2.5 text-[16px] font-semibold text-ink">“{item.beforeAfter.after}”</p>
              </div>
            </div>
            <p className="border-t border-line bg-[#f7f9fc] px-5 py-2.5 text-[13px] text-ink-2">{item.beforeAfter.note}</p>
          </div>
        </section>

        {/* Related Brand Teardowns */}
        {teardowns.length > 0 && (
          <section aria-labelledby="industry-teardowns">
            <h2 id="industry-teardowns" className="text-[20px] font-semibold tracking-display text-ink">
              Real teardowns to study alongside {item.shortName}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {teardowns.map((t) => (
                <Link key={t.slug} href={`/examples/${t.slug}`} className="group rounded-xl border border-line bg-white p-5 hover:border-ink/35">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15.5px] font-semibold text-ink group-hover:underline">{t.name}</span>
                    <span className="text-[18px] font-bold tabular-nums" style={{ color: scoreColor(t.overall) }}>
                      {t.overall}/100
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-faint">{t.domain}</p>
                  <p className="mt-2 text-[13.5px] text-muted">{t.verdict}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Inline CTA */}
        <section className="sky-card rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            Roast your {item.shortName.toLowerCase()} landing page in 45 seconds
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown. Full report &amp; PDF: {PRICE_LABEL} one-time.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source={`industry_bottom_${item.slug}`} />
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="industry-faq">
          <h2 id="industry-faq" className="text-[22px] font-semibold tracking-display text-ink">
            {item.shortName} landing page roast FAQs
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line bg-white">
            {item.faqs.map(([q, a]) => (
              <details key={q} className="group px-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-[14.5px] font-medium text-ink">
                  {q}
                  <span className="text-faint">+</span>
                </summary>
                <p className="-mt-1 pb-4 text-[14px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Other industries */}
        <section className="border-t border-line pt-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[17px] font-semibold text-ink">Explore other industry roasts</h2>
            <Link href="/startup-roast" className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-ink">
              <ArrowLeft size={13} aria-hidden="true" /> All industries
            </Link>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/startup-roast/${o.slug}`} className="rounded-lg border border-line bg-white p-4 hover:border-ink/35">
                <p className="text-[14px] font-semibold text-ink">{o.shortName}</p>
                <p className="mt-1 line-clamp-2 text-[12px] text-muted">{o.buyerPsychology}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
