import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckSquare, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { LaunchChecklistInteractive } from "@/components/tools/LaunchChecklistInteractive";
import { getGuide } from "@/lib/guides";
import { getLaunchChecklist, LAUNCH_CHECKLISTS } from "@/lib/programmatic";
import { absoluteUrl, articleSchema, breadcrumbSchema, faqPageSchema, howToSchema } from "@/lib/seo";
import { PRICE_LABEL } from "@/lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return LAUNCH_CHECKLISTS.map((l) => ({ type: l.slug }));
}

type Props = { params: Promise<{ type: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const item = getLaunchChecklist(type);
  if (!item) return { title: "Launch checklist not found" };
  const canonical = `/launch-checklist/${item.slug}`;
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

export default async function LaunchChecklistDetailPage({ params }: Props) {
  const { type } = await params;
  const item = getLaunchChecklist(type);
  if (!item) notFound();

  const canonicalPath = `/launch-checklist/${item.slug}`;
  const guide = getGuide(item.relatedGuideSlug);
  const others = LAUNCH_CHECKLISTS.filter((x) => x.slug !== item.slug).slice(0, 3);
  const flatSteps = item.groups.flatMap((g) => g.items.map((i) => ({ name: i.task, text: i.why })));

  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema({
              headline: item.name,
              description: item.metaDescription,
              path: canonicalPath,
              datePublished: item.publishedAt,
              image: absoluteUrl(`${canonicalPath}/opengraph-image`),
              keywords: item.keywords,
            }),
            howToSchema({
              name: item.name,
              description: item.aiSummary,
              steps: flatSteps,
            }),
            faqPageSchema(item.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Launch checklists", path: "/launch-checklist" },
              { name: item.shortName, path: canonicalPath },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[940px] space-y-10 px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="text-faint">/</span>
          <Link href="/launch-checklist" className="hover:text-ink">
            Launch checklists
          </Link>
          <span className="text-faint">/</span>
          <span className="font-medium text-ink">{item.name}</span>
        </nav>

        <header className="max-w-[780px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-[#067647]">
            <CheckSquare size={12} aria-hidden="true" /> {item.badge} · {flatSteps.length} steps
          </span>
          <h1 className="mt-3 text-[30px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[40px]">
            {item.heroHeading}
          </h1>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-ink-2">{item.heroIntro}</p>
        </header>

        {/* AI Summary Box */}
        <aside aria-label="Quick summary" className="rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-5">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Key Summary · {item.name}
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{item.aiSummary}</p>
        </aside>

        {/* Interactive Checklist */}
        <LaunchChecklistInteractive slug={item.slug} groups={item.groups} />

        {/* Pre-Launch Roast CTA */}
        <section className="sky-card rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            Audit your landing page before launch day hits
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown in 45 seconds. Full report &amp; PDF: {PRICE_LABEL} one-time.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source={`checklist_${item.slug}`} />
          </div>
        </section>

        {/* FAQs */}
        <section aria-labelledby="checklist-faq">
          <h2 id="checklist-faq" className="text-[22px] font-semibold tracking-display text-ink">
            {item.shortName} launch FAQs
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

        {/* Related Checklists & Guides */}
        <section className="space-y-6 border-t border-line pt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/startup-launch-preparation" className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white p-5 hover:border-ink/35">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Full launch guide</p>
                <p className="mt-0.5 text-[15px] font-semibold text-ink">72-Hour Startup Launch Preparation Playbook</p>
              </div>
              <ArrowRight size={14} className="shrink-0 text-faint" aria-hidden="true" />
            </Link>
            {guide && (
              <Link href={`/guides/${guide.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white p-5 hover:border-ink/35">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Conversion guide</p>
                  <p className="mt-0.5 text-[15px] font-semibold text-ink">{guide.title}</p>
                </div>
                <ArrowRight size={14} className="shrink-0 text-faint" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[17px] font-semibold text-ink">More interactive launch checklists</h2>
              <Link href="/launch-checklist" className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-ink">
                <ArrowLeft size={13} aria-hidden="true" /> All checklists
              </Link>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/launch-checklist/${o.slug}`} className="rounded-lg border border-line bg-white p-4 hover:border-ink/35">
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
