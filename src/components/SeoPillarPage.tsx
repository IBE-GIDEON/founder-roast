import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { absoluteUrl, articleSchema, breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import type { SeoPillarData } from "@/lib/seo-pages";
import { PRICE_LABEL } from "@/lib/site";

export function buildPillarMetadata(p: SeoPillarData): Metadata {
  const canonical = `/${p.slug}`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonical),
      title: `${p.metaTitle} · Founder Roast`,
      description: p.metaDescription,
      publishedTime: p.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.metaDescription,
    },
  };
}

export function SeoPillarPage({ data: p }: { data: SeoPillarData }) {
  const canonicalPath = `/${p.slug}`;

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareAppSchema({
              name: `${p.label} · Founder Roast`,
              description: p.metaDescription,
              url: absoluteUrl(canonicalPath),
            }),
            articleSchema({
              headline: p.h1,
              description: p.metaDescription,
              path: canonicalPath,
              datePublished: p.publishedAt,
              keywords: p.keywords,
            }),
            faqPageSchema(p.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: p.label, path: canonicalPath },
            ]),
          ],
        }}
      />

      {/* Hero with live RoastForm above the fold */}
      <div className="relative">
        <div className="absolute inset-x-0 top-0 z-20">
          <Nav />
        </div>
        <section className="sky-hero relative overflow-hidden pt-16">
          <div className="relative z-10 mx-auto max-w-[780px] px-4 pb-16 pt-10 text-center sm:pb-20 sm:pt-14">
            <nav aria-label="Breadcrumb" className="flex justify-center gap-2 text-[12px] text-ink/60">
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
              <span>/</span>
              <span className="font-medium text-ink">{p.label}</span>
            </nav>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink shadow-sm">
              <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> {p.eyebrow}
            </span>
            <h1 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-display text-ink sm:text-[46px]">
              {p.h1}
            </h1>
            <p className="mx-auto mt-4 max-w-[610px] text-[15.5px] leading-relaxed text-ink/70 sm:text-[16.5px]">
              {p.intro}
            </p>
            <div className="mx-auto mt-7 max-w-[600px]">
              <RoastForm source={`pillar_${p.slug}`} />
            </div>
          </div>
        </section>
      </div>

      <main id="main-content" className="mx-auto max-w-[980px] space-y-12 px-4 py-12 sm:px-6 sm:py-16">
        {/* AI Search & Executive Summary Box */}
        <aside aria-label="Quick summary" className="rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-6">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Key Summary · {p.label}
          </p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-ink">What it is</dt>
              <dd className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{p.aiSummary.whatItIs}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-ink">Best for</dt>
              <dd className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{p.aiSummary.whoItsFor}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-ink">How it works</dt>
              <dd className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{p.aiSummary.howItWorks}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.05em] text-ink">Primary outcome</dt>
              <dd className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{p.aiSummary.keyOutcome}</dd>
            </div>
          </dl>
        </aside>

        {/* Core 4 Pillars */}
        <section aria-labelledby="pillars-heading">
          <h2 id="pillars-heading" className="text-[24px] font-semibold tracking-display text-ink sm:text-[28px]">
            What Founder Roast evaluates for {p.primaryKeyword}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {p.pillars.map((item, idx) => (
              <div key={item.title} className="rounded-xl border border-line bg-white p-5">
                <span className="font-mono text-[12px] font-semibold text-[#2c5fa8]">0{idx + 1}</span>
                <h3 className="mt-1.5 text-[16.5px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Structured Semantic Sections */}
        <article className="space-y-8">
          {p.sections.map((sec) => (
            <section key={sec.heading} className="rounded-xl border border-line bg-white p-6 sm:p-7">
              <h2 className="text-[21px] font-semibold tracking-display text-ink">{sec.heading}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{sec.body}</p>
              <ul className="mt-4 space-y-2.5">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-2">
                    <CheckCircle2 size={16} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>

        {/* Before / After Upgrade */}
        <section aria-labelledby="before-after-heading">
          <h2 id="before-after-heading" className="text-[22px] font-semibold tracking-display text-ink">
            Real-world before vs. after upgrade
          </h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white">
            <div className="grid md:grid-cols-2 md:divide-x md:divide-line">
              <div className="bg-[#fafbfc] p-5">
                <span className="inline-flex rounded bg-[#fef3f2] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#b42318]">
                  Before · Common leak
                </span>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{p.beforeAfter.before}</p>
              </div>
              <div className="border-t border-line p-5 md:border-t-0">
                <span className="inline-flex rounded bg-[#ecfdf3] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#067647]">
                  After · Conversion-ready
                </span>
                <p className="mt-2.5 text-[14.5px] font-semibold leading-relaxed text-ink">{p.beforeAfter.after}</p>
              </div>
            </div>
            <p className="border-t border-line bg-[#f7f9fc] px-5 py-3 text-[13px] text-ink-2">
              <strong className="font-semibold text-ink">Why it wins:</strong> {p.beforeAfter.why}
            </p>
          </div>
        </section>

        {/* Bottom Inline Roast CTA */}
        <section className="sky-card rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            Run your free 45-second roast right now
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Free overall score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown. Full report &amp; PDF: {PRICE_LABEL} one-time.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source={`pillar_bottom_${p.slug}`} />
          </div>
        </section>

        {/* FAQ Section */}
        <section aria-labelledby="pillar-faq">
          <h2 id="pillar-faq" className="text-[22px] font-semibold tracking-display text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line bg-white">
            {p.faqs.map(([q, a]) => (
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

        {/* Internal Link Mesh */}
        <section aria-labelledby="related-heading" className="border-t border-line pt-8">
          <h2 id="related-heading" className="text-[18px] font-semibold text-ink">
            Related founder resources
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.relatedLinks.map((rl) => (
              <Link
                key={rl.href}
                href={rl.href}
                className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-white p-4 transition-colors hover:border-ink/35"
              >
                <div>
                  <p className="text-[14.5px] font-semibold text-ink group-hover:underline">{rl.label}</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{rl.note}</p>
                </div>
                <ArrowRight size={15} className="shrink-0 text-faint group-hover:text-ink" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
