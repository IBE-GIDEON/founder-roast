import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { GUIDES } from "@/lib/guides";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Startup Landing Page & Conversion Optimization Guides",
  description:
    "Actionable, zero-fluff playbooks for startup founders: 40-point landing page roast checklist, hero copy formulas, SaaS pricing page fixes, social proof, and positioning tests.",
  keywords: [
    "landing page conversion guides",
    "startup landing page best practices",
    "saas cro playbooks",
    "landing page copywriting guide",
    "startup positioning guide",
  ],
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Startup Landing Page & CRO Guides · Founder Roast",
    description:
      "Practical conversion playbooks with real before/after rewrites to turn skeptical visitors into paying customers.",
    url: absoluteUrl("/guides"),
  },
};

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Startup Landing Page & Conversion Optimization Guides",
              url: absoluteUrl("/guides"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: GUIDES.map((g, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: g.title,
                  url: absoluteUrl(`/guides/${g.slug}`),
                })),
              },
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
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
            <BookOpen size={13} className="text-[#2c5fa8]" aria-hidden="true" /> Founder CRO Playbooks
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Landing page guides built on what actually moves conversion
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            No fluff, no generic marketing clichés. Concrete checklists, formulas, and before/after examples you can ship to your landing page this afternoon.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-semibold uppercase tracking-[0.06em] text-[#2c5fa8]">{g.category}</span>
                  <span className="text-faint">{g.readTime}</span>
                </div>
                <h2 className="mt-2.5 text-[19px] font-semibold leading-snug text-ink group-hover:underline">{g.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{g.metaDescription}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                Read guide <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="sky-card mt-14 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            Want AI to run this entire checklist on your site automatically?
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Paste your URL for a free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown in 45 seconds.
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
