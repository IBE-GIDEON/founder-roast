import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Scale } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { COMPARISONS, getComparison } from "@/lib/comparisons";
import { getGuide } from "@/lib/guides";
import { absoluteUrl, articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/seo";
import { PRICE_LABEL } from "@/lib/site";
import { getUseCase } from "@/lib/use-cases";

export const revalidate = 3600;

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return { title: "Comparison not found" };
  const canonical = `/vs/${c.slug}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonical),
      title: `${c.metaTitle} · Founder Roast`,
      description: c.metaDescription,
      publishedTime: c.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.metaDescription,
    },
  };
}

export default async function ComparisonDetailPage({ params }: Props) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();

  const canonicalPath = `/vs/${c.slug}`;
  const guide = getGuide(c.relatedGuideSlug);
  const useCase = getUseCase(c.relatedUseCaseSlug);
  const more = COMPARISONS.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema({
              headline: c.heroHeading,
              description: c.metaDescription,
              path: canonicalPath,
              datePublished: c.publishedAt,
              image: absoluteUrl(`${canonicalPath}/opengraph-image`),
              keywords: c.keywords,
            }),
            faqPageSchema(c.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Comparisons", path: "/vs" },
              { name: `Founder Roast ${c.shortLabel}`, path: canonicalPath },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="text-faint">/</span>
          <Link href="/vs" className="hover:text-ink">
            Comparisons
          </Link>
          <span className="text-faint">/</span>
          <span className="font-medium text-ink">Founder Roast {c.shortLabel}</span>
        </nav>

        <header className="mt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-[#2c5fa8]">
            <Scale size={12} aria-hidden="true" /> Honest side-by-side comparison
          </span>
          <h1 className="mt-3 text-[30px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[40px]">
            {c.heroHeading}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{c.heroSummary}</p>
        </header>

        {/* Honest TL;DR Verdict */}
        <section aria-labelledby="tldr-heading" className="mt-8 rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-6">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">TL;DR Verdict</p>
          <h2 id="tldr-heading" className="mt-1.5 text-[18px] font-semibold leading-snug text-ink">
            {c.tldrVerdict}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-muted">Pick {c.alternativeName} if…</p>
              <ul className="mt-3 space-y-2.5">
                {c.pickAlternativeIf.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-2">
                    <CheckCircle2 size={15} className="mt-[3px] shrink-0 text-muted" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-ink/15 bg-white p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#067647]">Pick Founder Roast if…</p>
              <ul className="mt-3 space-y-2.5">
                {c.pickFounderRoastIf.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-2">
                    <CheckCircle2 size={15} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Side-by-side Matrix */}
        <section aria-labelledby="matrix-heading" className="mt-10">
          <h2 id="matrix-heading" className="text-[22px] font-semibold tracking-display text-ink">
            Side-by-side breakdown
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-line bg-[#fafbfc]">
                  <th className="px-5 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.07em] text-faint">Dimension</th>
                  <th className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.07em] text-ink">Founder Roast</th>
                  <th className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.07em] text-muted">{c.alternativeName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {c.matrix.map((row) => (
                  <tr key={row.dimension}>
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">
                      {row.dimension}
                    </th>
                    <td className="px-5 py-4 text-ink-2">{row.founderRoast}</td>
                    <td className="px-5 py-4 text-muted">{row.alternative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Deep-dive prose */}
        <article className="mt-10 space-y-6">
          {c.deepDive.map((sec) => (
            <section key={sec.heading} className="rounded-xl border border-line bg-white p-6">
              <h2 className="text-[20px] font-semibold tracking-display text-ink">{sec.heading}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{sec.body}</p>
            </section>
          ))}
        </article>

        {/* Inline Roast Form CTA */}
        <section className="sky-card mt-12 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            See what Founder Roast catches on your site in 45 seconds
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown with zero signup. Full report &amp; rewrite: {PRICE_LABEL} one-time.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" />
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="vs-faq" className="mt-12">
          <h2 id="vs-faq" className="text-[22px] font-semibold tracking-display text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line bg-white">
            {c.faqs.map(([q, a]) => (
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

        {/* Related links */}
        <section className="mt-12 space-y-6 border-t border-line pt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {guide && (
              <Link href={`/guides/${guide.slug}`} className="rounded-lg border border-line bg-white p-5 transition-colors hover:border-ink/35">
                <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Recommended guide</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{guide.title}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-muted">
                  Read playbook <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            )}
            {useCase && (
              <Link href={`/for/${useCase.slug}`} className="rounded-lg border border-line bg-white p-5 transition-colors hover:border-ink/35">
                <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Tailored vertical audit</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{useCase.title}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-muted">
                  Open checklist <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[17px] font-semibold text-ink">More comparisons</h2>
              <Link href="/vs" className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-ink">
                <ArrowLeft size={13} aria-hidden="true" /> All comparisons
              </Link>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {more.map((m) => (
                <Link key={m.slug} href={`/vs/${m.slug}`} className="rounded-lg border border-line bg-white p-4 transition-colors hover:border-ink/35">
                  <p className="text-[14px] font-semibold text-ink">Founder Roast {m.shortLabel}</p>
                  <p className="mt-1 line-clamp-2 text-[12.5px] text-muted">{m.tldrVerdict}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
