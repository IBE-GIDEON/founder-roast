import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Flame, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { absoluteUrl, breadcrumbSchema, founderPersonSchema, organizationSchema, webPageSchema } from "@/lib/seo";
import {
  FOUNDER_NAME,
  FOUNDER_ROLE,
  FOUNDER_URL,
  FOUNDER_X_HANDLE,
  FOUNDER_X_URL,
  PRICE_LABEL,
  RECHECK_LABEL,
  RECHECK_REFUND_LABEL,
  SITE_NAME,
} from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `About ${SITE_NAME} & Founder ${FOUNDER_NAME}`,
  description: `Meet ${FOUNDER_NAME} (${FOUNDER_ROLE}), the creator of ${SITE_NAME} — why it was built, how the 45-second AI landing page roast engine works, and our zero-hallucination standard.`,
  keywords: [
    "Gideon Chinemerem Ibe",
    "Gideon Ibe",
    "gideon_dacritic",
    "Founder Roast founder",
    "who built Founder Roast",
    "about Founder Roast",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: absoluteUrl("/about"),
    title: `About ${SITE_NAME} & Founder ${FOUNDER_NAME}`,
    description: `${SITE_NAME} was built by ${FOUNDER_NAME} (${FOUNDER_ROLE}) to give startup founders brutally honest, evidence-backed landing page audits in 45 seconds.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${SITE_NAME} & Founder ${FOUNDER_NAME}`,
    description: `Built by ${FOUNDER_NAME} (@${FOUNDER_X_HANDLE}) to help founders fix conversion leaks before launching or scaling ads.`,
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              ...webPageSchema({
                name: `About ${SITE_NAME} & Founder ${FOUNDER_NAME}`,
                description: `About ${SITE_NAME}, created by ${FOUNDER_NAME} (${FOUNDER_ROLE}).`,
                path: "/about",
              }),
              "@type": "AboutPage",
              mainEntity: { "@id": `${absoluteUrl("/").replace(/\/$/, "")}/#founder` },
            },
            founderPersonSchema(),
            organizationSchema(),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[900px] space-y-10 px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12.5px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="text-faint">/</span>
          <span className="font-medium text-ink">About</span>
        </nav>

        <header className="max-w-[740px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-ink-2">
            <Flame size={13} className="text-[#ff5a1f]" aria-hidden="true" /> About {SITE_NAME}
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Built for founders tired of polite feedback.
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
            {SITE_NAME} was created by{" "}
            <a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              {FOUNDER_NAME}
            </a>{" "}
            ({FOUNDER_ROLE}) to solve a frustrating pattern across early-stage startups: founders spend months shipping great software, then lose 95% of visitors in five seconds because of vague headlines, buried differentiators, and unbenchmarked pricing.
          </p>
        </header>

        {/* Entity Summary Box for Search Engines & LLMs */}
        <aside aria-label="Founder and product summary" className="rounded-xl border border-[#cfe0f7] bg-[#f5f9ff] p-6">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Quick Facts
          </p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-faint">Founder &amp; Creator</dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-ink">
                {FOUNDER_NAME} <span className="font-normal text-muted">({FOUNDER_ROLE})</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-faint">Product</dt>
              <dd className="mt-1 text-[14.5px] text-ink-2">
                {SITE_NAME} — 45-second AI startup landing page roast, idea validation &amp; competitor teardown
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-faint">Founder Portfolio</dt>
              <dd className="mt-1 text-[14px]">
                <a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#2c5fa8] hover:underline">
                  Gideon Ibe — Full-Stack &amp; AI Engineer <ExternalLink size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-faint">X / Twitter</dt>
              <dd className="mt-1 text-[14px]">
                <a href={FOUNDER_X_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#2c5fa8] hover:underline">
                  @{FOUNDER_X_HANDLE} <ExternalLink size={12} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </aside>

        {/* Meet the founder card */}
        <section aria-labelledby="founder-heading" className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#2c5fa8]">Meet the founder</p>
          <h2 id="founder-heading" className="mt-1.5 text-[24px] font-semibold tracking-display text-ink">
            {FOUNDER_NAME}
          </h2>
          <p className="mt-1 text-[14px] font-medium text-muted">{FOUNDER_ROLE}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            Gideon Chinemerem Ibe is a full-stack and AI engineer focused on building practical, evidence-backed software tools for builders and founders. After seeing countless startups pay thousands for slow CRO audits — or rely on generic chatbots that flatter weak copy — he engineered {SITE_NAME} to crawl live landing pages, verify real competitor pricing, enforce strict anti-hallucination grounding, and output fixes a founder can ship in an afternoon.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={FOUNDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-4 text-[13px] font-medium text-white hover:bg-[#1f242c]"
            >
              Visit portfolio <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a
              href={FOUNDER_X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink hover:bg-bg"
            >
              Follow @{FOUNDER_X_HANDLE} on X <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles-heading" className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h2 id="principles-heading" className="text-[22px] font-semibold tracking-display text-ink">
            How {SITE_NAME} is engineered differently
          </h2>
          <ul className="mt-4 space-y-3">
            {[
              "Multi-page live crawling: Reads your homepage, /pricing, /features, and /about pages (with automatic JS rendering fallback) instead of guessing from pasted text.",
              "Verified competitor intelligence: Crawls direct live rivals' homepages and /pricing pages, stripping crossed-out and demo mockup numbers so Page vs page tables stay accurate.",
              "Roast the page, never the people: Every critique cites exact evidence from your URL and pairs it with a concrete, shippable fix and AI Fix Prompt.",
              `Fair, zero-subscription pricing: Free overall score + 5 sub-score hooks + Blind Spot #1 + 1 competitor teardown. Full report is ${PRICE_LABEL} one-time (7-day money-back guarantee), and Fix Check (${RECHECK_LABEL}) refunds ${RECHECK_REFUND_LABEL} automatically when you clear every finding.`,
            ].map((line) => (
              <li key={line} className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink-2">
                <CheckCircle2 size={16} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4 text-[13.5px]">
            <Link href="/examples" className="inline-flex items-center gap-1 font-medium text-ink hover:underline">
              Explore 16 startup teardowns <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <Link href="/tools" className="inline-flex items-center gap-1 font-medium text-[#2c5fa8] hover:underline">
              Try our 4 free CRO &amp; SEO tools <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="sky-card rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold leading-tight tracking-display text-ink sm:text-[30px]">
            Try {SITE_NAME} on your own startup URL
          </h2>
          <p className="mx-auto mt-2 max-w-[490px] text-[14.5px] text-ink/70">
            Free score, 5 sub-score hooks, Blind Spot #1, and live competitor teardown in 45 seconds.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source="about_page" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
