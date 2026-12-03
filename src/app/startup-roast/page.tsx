import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { INDUSTRY_ROASTS } from "@/lib/programmatic";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Startup Roasts by Industry: Fintech, Healthtech, Cybersecurity & More",
  description:
    "Explore AI startup landing page roasts tailored to Fintech, Healthtech, Edtech, E-Commerce SaaS, Cybersecurity, HR Tech, Martech, and Climate Tech startups.",
  keywords: [
    "startup roast by industry",
    "fintech startup roast",
    "healthtech landing page audit",
    "cybersecurity startup roast",
    "saas industry conversion audit",
  ],
  alternates: { canonical: "/startup-roast" },
  openGraph: {
    title: "Startup Roasts by Industry · Founder Roast",
    description:
      "Industry-specific conversion leaks, buyer psychology benchmarks, before/after hero rewrites, and free 45-second URL roasts.",
    url: absoluteUrl("/startup-roast"),
  },
};

export default function IndustryRoastHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Startup Roasts by Industry",
              description: "Industry-specific startup landing page roasts and conversion teardown benchmarks.",
              url: absoluteUrl("/startup-roast"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: INDUSTRY_ROASTS.map((ind, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: `${ind.shortName} Startup Roast`,
                  url: absoluteUrl(`/startup-roast/${ind.slug}`),
                })),
              },
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Startup roasts by industry", path: "/startup-roast" },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[1080px] px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-[720px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-ink-2">
            <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> Industry roasts
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Startup landing page roasts tailored to your industry
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            A CISO evaluating cybersecurity SaaS and a Shopify merchant installing a retention app trust completely different proof. Pick your industry to see the exact conversion leaks killing signups—or roast your URL right now.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {INDUSTRY_ROASTS.map((ind) => (
            <Link
              key={ind.slug}
              href={`/startup-roast/${ind.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-5 transition-colors hover:border-ink/35"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Industry roast</p>
                <h2 className="mt-2 text-[17.5px] font-semibold leading-snug text-ink group-hover:underline">{ind.shortName}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{ind.buyerPsychology}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink">
                Open {ind.shortName} roast <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="sky-card mt-14 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            Roast your startup landing page free in 45 seconds
          </h2>
          <p className="mx-auto mt-2 max-w-[490px] text-[14.5px] text-ink/70">
            Free overall score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown—zero signup required.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source="industry_hub" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
