import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { COMPARISONS } from "@/lib/comparisons";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Founder Roast Comparisons: vs. ChatGPT, CRO Agencies, Hotjar & More",
  description:
    "Honest side-by-side comparisons of Founder Roast vs. ChatGPT, CRO agencies, manual video roast services, Hotjar heatmaps, Wynter message testing, and Google Lighthouse.",
  keywords: [
    "founder roast comparisons",
    "founder roast alternatives",
    "roast my landing page alternative",
    "landing page audit tool comparison",
    "ai landing page audit vs cro agency",
  ],
  alternates: { canonical: "/vs" },
  openGraph: {
    title: "Founder Roast Comparisons · Honest Side-by-Side Breakdowns",
    description:
      "When to pick Founder Roast—and when ChatGPT, a CRO agency, Hotjar, Wynter, or Lighthouse is genuinely the better tool.",
    url: absoluteUrl("/vs"),
  },
};

export default function ComparisonsHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Founder Roast Comparisons & Alternatives",
              description: "Honest comparisons of Founder Roast against other ways startups audit and optimize landing pages.",
              url: absoluteUrl("/vs"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: COMPARISONS.map((c, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: `Founder Roast ${c.shortLabel}`,
                  url: absoluteUrl(`/vs/${c.slug}`),
                })),
              },
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Comparisons", path: "/vs" },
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
            <Scale size={13} className="text-[#2c5fa8]" aria-hidden="true" /> Honest comparisons
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            How Founder Roast compares to every other way to audit your landing page
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            No fake all-green checkmark matrices. Every comparison below spells out exactly when the alternative is the smarter choice—and when Founder Roast saves you weeks and thousands of dollars.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPARISONS.map((c) => (
            <Link
              key={c.slug}
              href={`/vs/${c.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/35"
            >
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Comparison</p>
                <h2 className="mt-2 text-[19px] font-semibold leading-snug text-ink group-hover:underline">
                  Founder Roast {c.shortLabel}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{c.tldrVerdict}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                Read honest breakdown <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="sky-card mt-14 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            Test Founder Roast on your own URL right now
          </h2>
          <p className="mx-auto mt-2 max-w-[490px] text-[14.5px] text-ink/70">
            Free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown in 45 seconds—zero signup required.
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
