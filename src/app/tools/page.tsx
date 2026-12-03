import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";
import { MINI_TOOLS } from "@/lib/tools";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Free Startup Landing Page & SEO Conversion Tools",
  description:
    "Four 100% free interactive CRO & SEO tools for startup founders: 5-second headline roaster, CTA button grader, Google SERP snippet simulator, and SaaS pricing page audit calculator.",
  keywords: [
    "free landing page tools",
    "startup headline grader",
    "cta button analyzer",
    "google serp preview tool",
    "saas pricing page audit tool",
  ],
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Free Startup Landing Page & SEO Tools · Founder Roast",
    description:
      "Grade your headline, score your CTA button, preview Google Search snippets, or audit your SaaS pricing page—free with zero signup.",
    url: absoluteUrl("/tools"),
  },
};

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Free Startup Landing Page & SEO Conversion Tools",
              description: "Interactive browser tools to grade startup headlines, CTAs, Google SERP previews, and pricing pages.",
              url: absoluteUrl("/tools"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: MINI_TOOLS.map((t, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: t.name,
                  url: absoluteUrl(`/tools/${t.slug}`),
                })),
              },
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Free tools", path: "/tools" },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[1080px] px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-[700px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-ink-2">
            <Sparkles size={13} className="text-[#2c5fa8]" aria-hidden="true" /> 100% free · No signup
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Free startup landing page &amp; SEO tools
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            Instant browser graders built from the exact conversion signals inside Founder Roast. Test a headline, button, Google snippet, or pricing page in seconds—then run a full URL roast when you want the deep teardown.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {MINI_TOOLS.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/35"
            >
              <div>
                <span className="inline-flex rounded-full bg-[#eef4fd] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2c5fa8]">
                  {t.badge}
                </span>
                <h2 className="mt-3 text-[20px] font-semibold leading-snug text-ink group-hover:underline">{t.name}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{t.heroSubheading}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink">
                Launch {t.shortName} <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="sky-card mt-14 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            Want us to audit your entire live startup automatically?
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Paste your URL for a free overall score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown in 45 seconds.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
