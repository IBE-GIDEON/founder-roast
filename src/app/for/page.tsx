import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";
import { USE_CASES } from "@/lib/use-cases";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "AI Landing Page Audits by Startup Type & Use Case",
  description:
    "Explore tailored AI landing page audits and conversion checklists for SaaS, AI startups, developer tools, indie hackers, pre-launch waitlists, and B2B teams.",
  alternates: { canonical: "/for" },
  openGraph: {
    title: "AI Landing Page Audits by Startup Type · Founder Roast",
    description:
      "Tailored conversion leak checklists, before/after rewrites, and free 45-second landing page roasts for every startup vertical.",
    url: absoluteUrl("/for"),
  },
};

export default function UseCasesHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "AI Landing Page Audits by Startup Type",
              url: absoluteUrl("/for"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: USE_CASES.map((u, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: u.title,
                  url: absoluteUrl(`/for/${u.slug}`),
                })),
              },
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Use cases", path: "/for" },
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
            <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> Tailored landing page roasts
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Landing page audits built for how your buyers actually decide
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            Developers, indie buyers, and B2B VPs judge pages completely differently. Pick your startup category to see the exact conversion leaks to fix—or paste your URL right now.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u) => (
            <Link
              key={u.slug}
              href={`/for/${u.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/35"
            >
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">{u.eyebrow}</p>
                <h2 className="mt-2 text-[18px] font-semibold leading-snug text-ink group-hover:underline">{u.label}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{u.heroSubheading}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                View audit checklist <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </section>

        <section className="sky-card mt-14 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            Ready to roast your landing page?
          </h2>
          <p className="mx-auto mt-2 max-w-[480px] text-[14.5px] text-ink/70">
            Free overall score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown in 45 seconds.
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
