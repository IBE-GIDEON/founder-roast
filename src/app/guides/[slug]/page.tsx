import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { getGuide, GUIDES } from "@/lib/guides";
import { absoluteUrl, articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/seo";
import { scoreColor } from "@/lib/site";
import { getTeardown } from "@/lib/teardowns";
import { getUseCase } from "@/lib/use-cases";

export const revalidate = 3600;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return { title: "Guide not found" };
  const canonical = `/guides/${g.slug}`;
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    keywords: g.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonical),
      title: `${g.metaTitle} · Founder Roast`,
      description: g.metaDescription,
      publishedTime: g.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: g.metaTitle,
      description: g.metaDescription,
    },
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const canonicalPath = `/guides/${g.slug}`;
  const teardowns = g.relatedTeardowns.map(getTeardown).filter((x): x is NonNullable<typeof x> => !!x);
  const useCase = getUseCase(g.relatedUseCaseSlug);
  const moreGuides = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema({
              headline: g.title,
              description: g.metaDescription,
              path: canonicalPath,
              datePublished: g.publishedAt,
              image: absoluteUrl(`${canonicalPath}/opengraph-image`),
              keywords: g.keywords,
            }),
            faqPageSchema(g.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: g.title, path: canonicalPath },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[860px] px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="text-faint">/</span>
          <Link href="/guides" className="hover:text-ink">
            Guides
          </Link>
          <span className="text-faint">/</span>
          <span className="font-medium text-ink">{g.category}</span>
        </nav>

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-0.5 font-medium text-[#2c5fa8]">
              <BookOpen size={12} aria-hidden="true" /> {g.category}
            </span>
            <span>{g.readTime}</span>
            <span>·</span>
            <time dateTime={g.publishedAt}>Updated {g.publishedAt}</time>
          </div>
          <h1 className="mt-3 text-[30px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[40px]">
            {g.title}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{g.intro}</p>
        </header>

        {/* Jump TOC */}
        <nav aria-label="Table of contents" className="mt-7 rounded-lg border border-line bg-white p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">In this guide</p>
          <ol className="mt-2.5 space-y-1.5 text-[14px]">
            {g.sections.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`} className="text-ink-2 hover:text-ink hover:underline">
                  {sec.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Article body */}
        <article className="mt-10 space-y-10">
          {g.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-20">
              <h2 className="text-[22px] font-semibold leading-snug tracking-display text-ink sm:text-[25px]">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-[15px] leading-relaxed text-ink-2">
                    {p}
                  </p>
                ))}
              </div>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5 rounded-lg border border-line bg-white p-5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-2">
                      <CheckCircle2 size={15} className="mt-[4px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.example && (
                <div className="mt-4 grid overflow-hidden rounded-lg border border-line bg-white md:grid-cols-2 md:divide-x md:divide-line">
                  <div className="bg-[#fafbfc] p-4">
                    <span className="inline-flex rounded bg-[#fef3f2] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#b42318]">
                      Before · Weak
                    </span>
                    <p className="mt-2 text-[14px] text-muted">“{sec.example.before}”</p>
                  </div>
                  <div className="border-t border-line p-4 md:border-t-0">
                    <span className="inline-flex rounded bg-[#ecfdf3] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#067647]">
                      After · Stronger
                    </span>
                    <p className="mt-2 text-[14px] font-semibold text-ink">“{sec.example.after}”</p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </article>

        {/* Inline Roast CTA */}
        <section className="sky-card mt-12 rounded-2xl px-6 py-9 text-center sm:px-10">
          <h2 className="text-[23px] font-semibold leading-tight tracking-display text-ink sm:text-[28px]">
            Test your own landing page against this guide in 45 seconds
          </h2>
          <p className="mx-auto mt-2 max-w-[490px] text-[14px] text-ink/70">
            Free overall score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown — no signup required.
          </p>
          <div className="mx-auto mt-6 max-w-[540px]">
            <RoastForm size="md" />
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="guide-faq" className="mt-12">
          <h2 id="guide-faq" className="text-[21px] font-semibold tracking-display text-ink">
            Common questions
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line bg-white">
            {g.faqs.map(([q, a]) => (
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

        {/* Related teardowns & use-case links */}
        {(teardowns.length > 0 || useCase) && (
          <section className="mt-12 space-y-5 border-t border-line pt-8">
            {useCase && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-white px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">Tailored audit</p>
                  <p className="mt-0.5 text-[15px] font-semibold text-ink">{useCase.title}</p>
                </div>
                <Link
                  href={`/for/${useCase.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:underline"
                >
                  Open playbook <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            )}
            {teardowns.length > 0 && (
              <div>
                <h2 className="text-[17px] font-semibold text-ink">See these principles in real teardowns</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {teardowns.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/examples/${t.slug}`}
                      className="rounded-lg border border-line bg-white p-4 transition-colors hover:border-ink/35"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[14px] font-semibold text-ink">{t.name}</span>
                        <span className="text-[15px] font-bold tabular-nums" style={{ color: scoreColor(t.overall) }}>
                          {t.overall}/100
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[12.5px] text-muted">{t.verdict}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-semibold text-ink">More founder guides</h2>
                <Link href="/guides" className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-ink">
                  <ArrowLeft size={13} aria-hidden="true" /> All guides
                </Link>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {moreGuides.map((mg) => (
                  <Link
                    key={mg.slug}
                    href={`/guides/${mg.slug}`}
                    className="rounded-lg border border-line bg-white p-4 transition-colors hover:border-ink/35"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2c5fa8]">{mg.category}</p>
                    <p className="mt-1 text-[13.5px] font-semibold leading-snug text-ink">{mg.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
