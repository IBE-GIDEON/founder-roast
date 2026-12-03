import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, MessageSquareText, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { getGuide } from "@/lib/guides";
import { FEEDBACK_CATEGORIES, getFeedbackCategory } from "@/lib/programmatic";
import { absoluteUrl, articleSchema, breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import { PRICE_LABEL } from "@/lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return FEEDBACK_CATEGORIES.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const item = getFeedbackCategory(category);
  if (!item) return { title: "Feedback category not found" };
  const canonical = `/startup-feedback/${item.slug}`;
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

export default async function FeedbackCategoryPage({ params }: Props) {
  const { category } = await params;
  const item = getFeedbackCategory(category);
  if (!item) notFound();

  const canonicalPath = `/startup-feedback/${item.slug}`;
  const guide = getGuide(item.relatedGuideSlug);
  const others = FEEDBACK_CATEGORIES.filter((x) => x.slug !== item.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareAppSchema({
              name: `${item.name} · Founder Roast`,
              description: item.metaDescription,
              url: absoluteUrl(canonicalPath),
              screenshot: absoluteUrl(`${canonicalPath}/opengraph-image`),
            }),
            articleSchema({
              headline: item.heroHeading,
              description: item.metaDescription,
              path: canonicalPath,
              datePublished: item.publishedAt,
              image: absoluteUrl(`${canonicalPath}/opengraph-image`),
              keywords: item.keywords,
            }),
            faqPageSchema(item.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Startup feedback", path: "/startup-feedback" },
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
              <Link href="/startup-feedback" className="hover:text-ink">
                Startup feedback
              </Link>
              <span>/</span>
              <span className="font-medium text-ink">{item.shortName}</span>
            </nav>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink shadow-sm">
              <MessageSquareText size={13} className="text-[#2c5fa8]" aria-hidden="true" /> {item.name}
            </span>
            <h1 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-display text-ink sm:text-[44px]">
              {item.heroHeading}
            </h1>
            <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-ink/70 sm:text-[16.5px]">
              {item.heroIntro}
            </p>
            <div className="mx-auto mt-7 max-w-[600px]">
              <RoastForm source={`feedback_${item.slug}`} />
            </div>
          </div>
        </section>
      </div>

      <main id="main-content" className="mx-auto max-w-[960px] space-y-12 px-4 py-12 sm:px-6 sm:py-16">
        <aside aria-label="Quick summary" className="rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-6">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Key Summary · {item.name}
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{item.aiSummary}</p>
        </aside>

        <section aria-labelledby="audit-items" className="rounded-xl border border-line bg-white p-6 sm:p-7">
          <h2 id="audit-items" className="text-[22px] font-semibold tracking-display text-ink">
            What our {item.name.toLowerCase()} engine checks automatically
          </h2>
          <ul className="mt-4 space-y-2.5">
            {item.whatWeAudit.map((line) => (
              <li key={line} className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink-2">
                <CheckCircle2 size={16} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="traps-heading">
          <h2 id="traps-heading" className="text-[22px] font-semibold tracking-display text-ink">
            3 traps founders hit when seeking {item.name.toLowerCase()}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {item.commonTraps.map((trap) => (
              <div key={trap.title} className="rounded-xl border border-line bg-white p-5">
                <AlertTriangle size={15} className="text-[#b42318]" aria-hidden="true" />
                <h3 className="mt-2.5 text-[15.5px] font-semibold text-ink">{trap.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{trap.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sky-card rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            Get unbiased {item.name.toLowerCase()} in 45 seconds
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown. Full report &amp; PDF: {PRICE_LABEL} one-time.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source={`feedback_bottom_${item.slug}`} />
          </div>
        </section>

        <section aria-labelledby="fb-faq">
          <h2 id="fb-faq" className="text-[22px] font-semibold tracking-display text-ink">
            Frequently asked questions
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

        <section className="space-y-6 border-t border-line pt-8">
          {guide && (
            <Link href={`/guides/${guide.slug}`} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white p-5 hover:border-ink/35">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Matching playbook</p>
                <p className="mt-0.5 text-[15.5px] font-semibold text-ink">{guide.title}</p>
              </div>
              <ArrowRight size={15} className="shrink-0 text-faint" aria-hidden="true" />
            </Link>
          )}
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[17px] font-semibold text-ink">More startup feedback categories</h2>
              <Link href="/startup-feedback" className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-ink">
                <ArrowLeft size={13} aria-hidden="true" /> All categories
              </Link>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/startup-feedback/${o.slug}`} className="rounded-lg border border-line bg-white p-4 hover:border-ink/35">
                  <p className="text-[14px] font-semibold text-ink">{o.name}</p>
                  <p className="mt-1 line-clamp-2 text-[12.5px] text-muted">{o.heroIntro}</p>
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
