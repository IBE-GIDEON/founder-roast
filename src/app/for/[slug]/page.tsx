import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { absoluteUrl, breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import { PRICE_LABEL, scoreColor } from "@/lib/site";
import { getTeardown } from "@/lib/teardowns";
import { getUseCase, USE_CASES } from "@/lib/use-cases";

export const revalidate = 3600;

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const u = getUseCase(slug);
  if (!u) return { title: "Use case not found" };
  const canonical = `/for/${u.slug}`;
  return {
    title: u.metaTitle,
    description: u.metaDescription,
    keywords: u.keywords,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: absoluteUrl(canonical),
      title: `${u.metaTitle} · Founder Roast`,
      description: u.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: u.metaTitle,
      description: u.metaDescription,
    },
  };
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const u = getUseCase(slug);
  if (!u) notFound();

  const canonicalPath = `/for/${u.slug}`;
  const teardowns = u.relatedTeardowns.map(getTeardown).filter((x): x is NonNullable<typeof x> => !!x);
  const otherUseCases = USE_CASES.filter((x) => x.slug !== u.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareAppSchema({
              name: u.title,
              description: u.metaDescription,
              url: absoluteUrl(canonicalPath),
              screenshot: absoluteUrl(`${canonicalPath}/opengraph-image`),
            }),
            faqPageSchema(u.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Use cases", path: "/for" },
              { name: u.label, path: canonicalPath },
            ]),
          ],
        }}
      />

      {/* Hero with live RoastForm above the fold */}
      <section className="sky-hero relative overflow-hidden">
        <Nav />
        <div className="relative z-10 mx-auto max-w-[740px] px-4 pb-16 pt-10 text-center sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="flex justify-center gap-2 text-[12px] text-ink/60">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <span>/</span>
            <Link href="/for" className="hover:text-ink">
              Use cases
            </Link>
            <span>/</span>
            <span className="font-medium text-ink">{u.label}</span>
          </nav>
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink shadow-sm">
            <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> {u.eyebrow}
          </span>
          <h1 className="mt-4 text-[34px] font-semibold leading-[1.06] tracking-display text-ink sm:text-[48px]">
            {u.heroHeading}
          </h1>
          <p className="mx-auto mt-4 max-w-[580px] text-[15.5px] leading-relaxed text-ink/70 sm:text-[16.5px]">
            {u.heroSubheading}
          </p>
          <div className="mx-auto mt-7 max-w-[600px]">
            <RoastForm />
          </div>
        </div>
      </section>

      <main id="main-content" className="mx-auto max-w-[1000px] space-y-14 px-4 py-14 sm:px-6 sm:py-16">
        {/* Category conversion leaks */}
        <section aria-labelledby="leaks-heading">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#b42318]">Top conversion leaks</p>
          <h2 id="leaks-heading" className="mt-1.5 text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            4 mistakes that quietly kill {u.label.toLowerCase()}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {u.leaks.map((leak, idx) => (
              <article key={leak.title} className="rounded-lg border border-line bg-white p-5">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#b42318]">
                  <AlertTriangle size={14} aria-hidden="true" /> Leak #0{idx + 1}
                </div>
                <h3 className="mt-2 text-[16px] font-semibold text-ink">{leak.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{leak.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Before / After Copy Rewrites */}
        <section aria-labelledby="rewrites-heading">
          <div className="flex items-center gap-2">
            <Sparkles size={17} className="text-[#2c5fa8]" aria-hidden="true" />
            <h2 id="rewrites-heading" className="text-[24px] font-semibold tracking-display text-ink sm:text-[28px]">
              Before vs. after copy upgrades for {u.label.toLowerCase()}
            </h2>
          </div>
          <div className="mt-5 space-y-4">
            {u.rewrites.map((rw) => (
              <div key={rw.before} className="overflow-hidden rounded-lg border border-line bg-white">
                <div className="grid md:grid-cols-2 md:divide-x md:divide-line">
                  <div className="bg-[#fafbfc] p-5">
                    <span className="inline-flex rounded bg-[#fef3f2] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#b42318]">
                      Before · Weak
                    </span>
                    <p className="mt-2.5 text-[15px] font-medium text-muted">“{rw.before}”</p>
                  </div>
                  <div className="border-t border-line p-5 md:border-t-0">
                    <span className="inline-flex rounded bg-[#ecfdf3] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#067647]">
                      After · Converts
                    </span>
                    <p className="mt-2.5 text-[15.5px] font-semibold text-ink">“{rw.after}”</p>
                  </div>
                </div>
                <p className="border-t border-line bg-[#f7f9fc] px-5 py-2.5 text-[12.5px] text-ink-2">
                  <strong className="font-semibold text-ink">Why it works:</strong> {rw.why}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What Founder Roast checks */}
        <section aria-labelledby="checks-heading" className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h2 id="checks-heading" className="text-[22px] font-semibold tracking-display text-ink">
            What our AI checks automatically on your page
          </h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {u.checks.map((item) => (
              <li key={item} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-2">
                <CheckCircle2 size={16} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-[13px] text-muted">
            Free overall score + 5 sub-score hooks + Blind Spot #1 + 1 full competitor teardown. Unlock the complete report &amp; PDF for{" "}
            <strong className="text-ink">{PRICE_LABEL} one-time</strong>.
          </p>
        </section>

        {/* Relevant Teardowns */}
        {teardowns.length > 0 && (
          <section aria-labelledby="examples-heading">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="examples-heading" className="text-[22px] font-semibold tracking-display text-ink">
                Real {u.label.toLowerCase()} teardowns to learn from
              </h2>
              <Link href="/examples" className="text-[13px] font-medium text-[#2c5fa8] hover:underline">
                Browse all teardowns →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {teardowns.map((t) => (
                <Link
                  key={t.slug}
                  href={`/examples/${t.slug}`}
                  className="group rounded-lg border border-line bg-white p-5 transition-colors hover:border-ink/35"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-ink group-hover:underline">{t.name}</span>
                    <span className="text-[18px] font-bold tabular-nums" style={{ color: scoreColor(t.overall) }}>
                      {t.overall}/100
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-faint">{t.domain}</p>
                  <p className="mt-2.5 text-[13px] leading-snug text-muted">{t.verdict}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Category FAQs */}
        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-[24px] font-semibold tracking-display text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line bg-white">
            {u.faqs.map(([q, a]) => (
              <details key={q} className="group px-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 text-[15px] font-medium text-ink">
                  {q}
                  <span className="text-faint">+</span>
                </summary>
                <p className="-mt-1 pb-4 text-[14px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Cross links */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-ink px-6 py-7 text-white sm:px-8">
          <div>
            <h2 className="text-[20px] font-semibold">Explore other startup audit playbooks</h2>
            <div className="mt-2 flex flex-wrap gap-3 text-[13px] text-white/75">
              {otherUseCases.map((other) => (
                <Link key={other.slug} href={`/for/${other.slug}`} className="underline decoration-white/30 hover:text-white">
                  {other.label}
                </Link>
              ))}
              {u.relatedGuides.map((gSlug) => (
                <Link key={gSlug} href={`/guides/${gSlug}`} className="underline decoration-white/30 hover:text-white">
                  Read guide →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/#roast"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-white px-4 text-[13.5px] font-medium text-ink hover:bg-white/90"
          >
            Roast my site free <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
