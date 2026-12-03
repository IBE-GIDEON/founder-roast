import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquareText, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { FEEDBACK_CATEGORIES } from "@/lib/programmatic";
import { absoluteUrl, breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";

export const revalidate = 3600;

const HUB_FAQS: [string, string][] = [
  [
    "Where can founders get honest startup feedback fast?",
    "Paste your URL into Founder Roast for instant, evidence-backed startup feedback across your landing page, MVP, pricing tiers, idea, and live competitors in 45 seconds—without waiting days on Reddit or Slack groups.",
  ],
  [
    "What categories of startup feedback does Founder Roast cover?",
    "Landing page feedback, MVP/beta feedback, SaaS pricing page feedback, startup idea validation feedback, positioning & messaging feedback, and homepage-to-signup flow feedback.",
  ],
  [
    "Is Founder Roast startup feedback free to try?",
    "Yes—you get an overall score /100, all 5 sub-score hooks, Blind Spot #1 with evidence & fix, and 1 live competitor teardown completely free with zero signup.",
  ],
];

export const metadata: Metadata = {
  title: "Startup Feedback: Instant, Honest AI Critique for Landing Pages, MVPs & Ideas",
  description:
    "Get brutal, actionable startup feedback in 45 seconds instead of polite compliments. Explore dedicated AI feedback flows for landing pages, MVPs, pricing, positioning, and ideas.",
  keywords: [
    "startup feedback",
    "get startup feedback",
    "honest startup feedback tool",
    "ai startup feedback",
    "founder feedback platform",
  ],
  alternates: { canonical: "/startup-feedback" },
  openGraph: {
    title: "Startup Feedback · Instant AI Critique for Founders",
    description:
      "Evidence-backed startup feedback on your landing page, MVP, pricing page, idea, and positioning—benchmarked live against competitors in 45 seconds.",
    url: absoluteUrl("/startup-feedback"),
  },
};

export default function StartupFeedbackHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareAppSchema({
              name: "Startup Feedback Tool · Founder Roast",
              description: "Instant AI startup feedback across landing pages, MVPs, pricing tiers, positioning, and business ideas.",
              url: absoluteUrl("/startup-feedback"),
            }),
            {
              "@type": "CollectionPage",
              name: "Startup Feedback Hub",
              url: absoluteUrl("/startup-feedback"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: FEEDBACK_CATEGORIES.map((c, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: c.name,
                  url: absoluteUrl(`/startup-feedback/${c.slug}`),
                })),
              },
            },
            faqPageSchema(HUB_FAQS),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Startup feedback", path: "/startup-feedback" },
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink shadow-sm">
              <MessageSquareText size={13} className="text-[#2c5fa8]" aria-hidden="true" /> Startup feedback engine
            </span>
            <h1 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-display text-ink sm:text-[46px]">
              Honest startup feedback in 45 seconds—zero sugarcoating
            </h1>
            <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-relaxed text-ink/70 sm:text-[16.5px]">
              Stop getting polite nods from friends or waiting three days for forum replies. Paste your startup URL for structured, competitor-benchmarked feedback on what&apos;s actually holding signups back.
            </p>
            <div className="mx-auto mt-7 max-w-[600px]">
              <RoastForm source="feedback_hub" />
            </div>
          </div>
        </section>
      </div>

      <main id="main-content" className="mx-auto max-w-[1060px] space-y-12 px-4 py-12 sm:px-6 sm:py-16">
        <aside aria-label="Quick summary" className="rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-6">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Key Summary · Startup Feedback
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
            Founder Roast is an instant AI startup feedback platform that crawls your public homepage, /pricing, /features, and /about pages alongside your live competitors. Choose any feedback focus below—landing pages, MVPs, pricing, positioning, startup ideas, or signup flows—to inspect the exact audit rubric.
          </p>
        </aside>

        <section aria-labelledby="feedback-cats">
          <h2 id="feedback-cats" className="text-[24px] font-semibold tracking-display text-ink sm:text-[28px]">
            Choose your startup feedback focus
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEEDBACK_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/startup-feedback/${c.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/35"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">Feedback category</p>
                  <h3 className="mt-2 text-[18.5px] font-semibold text-ink group-hover:underline">{c.name}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{c.heroIntro}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  Explore {c.shortName} feedback <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="feedback-hub-faq">
          <h2 id="feedback-hub-faq" className="text-[22px] font-semibold tracking-display text-ink">
            Common questions about startup feedback
          </h2>
          <div className="mt-4 divide-y divide-line border-y border-line bg-white">
            {HUB_FAQS.map(([q, a]) => (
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
      </main>

      <Footer />
    </div>
  );
}
