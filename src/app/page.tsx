import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  CheckSquare,
  ClipboardPaste,
  Flame,
  Gauge,
  Globe,
  MousePointerClick,
  Quote,
  Scale,
  ScanSearch,
  Smartphone,
  Sparkles,
  Tag,
  Type,
  Wrench,
} from "lucide-react";
import { Mascot } from "@/components/Brand";
import { CloudBank, CloudField } from "@/components/Clouds";
import { Faq, FAQ_ITEMS } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { SampleReport } from "@/components/SampleReport";
import { SocialProof } from "@/components/SocialProof";
import { TrackedLink } from "@/components/TrackedLink";
import { roastCount } from "@/lib/reports";
import { faqPageSchema, founderPersonSchema, howToSchema, organizationSchema, softwareAppSchema, webSiteSchema } from "@/lib/seo";
import { PRICE_LABEL, PRICE_USD_CENTS, RECHECK_LABEL, RECHECK_REFUND_LABEL } from "@/lib/site";

// Lazy-load below-the-fold interactive tile grid to keep initial above-the-fold JS lean for Core Web Vitals.
const FeaturePanel = dynamic(() => import("@/components/FeaturePanel").then((m) => m.FeaturePanel));

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SIGNALS = [
  { icon: Type, label: "Headline clarity" },
  { icon: MousePointerClick, label: "CTA strength" },
  { icon: Quote, label: "Social proof" },
  { icon: Tag, label: "Pricing" },
  { icon: Gauge, label: "Page weight" },
  { icon: BadgeCheck, label: "Trust signals" },
  { icon: Globe, label: "Meta & sharing" },
  { icon: Smartphone, label: "Mobile ready" },
];

const STEPS = [
  {
    icon: ClipboardPaste,
    title: "Paste your URL",
    body: "Any public landing page. No signup, no install, no ‘book a call’.",
  },
  {
    icon: ScanSearch,
    title: "We crawl and score it",
    body: "Homepage, pricing and about pages, read like a skeptical buyer would, in under a minute.",
  },
  {
    icon: Wrench,
    title: "Fix it and verify",
    body: "Ship the top fixes, run a fix check on the original findings, and get half back when you clear them all.",
  },
];

const RESOURCE_HUBS = [
  {
    icon: Flame,
    eyebrow: "16 Brand Teardowns",
    title: "Real startup landing page roasts",
    body: "Inspect scored teardowns of Linear, Stripe, Vercel, PostHog, Figma, Supabase, Cursor, and Shopify—with blind spots and hero rewrites.",
    href: "/examples",
    cta: "Browse all 16 teardowns",
    links: [
      { label: "Linear (86)", href: "/examples/linear" },
      { label: "Stripe (88)", href: "/examples/stripe" },
      { label: "Supabase (89)", href: "/examples/supabase" },
      { label: "Cursor (84)", href: "/examples/cursor" },
    ],
  },
  {
    icon: Sparkles,
    eyebrow: "Free Founder Tools",
    title: "Instant headline, CTA, SERP & pricing graders",
    body: "Grade your H1 for buzzwords, score CTA friction, simulate Google SERP truncation, or self-audit your SaaS pricing page—100% free.",
    href: "/tools",
    cta: "Open free tools",
    links: [
      { label: "Headline Roaster", href: "/tools/headline-roaster" },
      { label: "CTA Grader", href: "/tools/cta-grader" },
      { label: "Google SERP Preview", href: "/tools/serp-preview" },
      { label: "Pricing Page Audit", href: "/tools/pricing-page-audit" },
    ],
  },
  {
    icon: CheckSquare,
    eyebrow: "Launch Checklists & Validation",
    title: "Prepare your startup launch before day one",
    body: "Interactive browser-saved launch checklists for Product Hunt, Show HN, SaaS launches, and paid ads—plus AI idea validation & feedback.",
    href: "/launch-checklist",
    cta: "Explore launch checklists",
    links: [
      { label: "Product Hunt Checklist", href: "/launch-checklist/product-hunt" },
      { label: "Startup Idea Validation", href: "/startup-idea-validation" },
      { label: "Startup Feedback", href: "/startup-feedback" },
      { label: "Launch Preparation", href: "/startup-launch-preparation" },
    ],
  },
  {
    icon: Scale,
    eyebrow: "Industry Roasts & Comparisons",
    title: "Tailored audits & honest tool comparisons",
    body: "See conversion benchmarks by industry (Fintech, Healthtech, Cybersecurity, Martech) and honest comparisons vs. ChatGPT, agencies, and Hotjar.",
    href: "/startup-roast",
    cta: "Explore industry roasts",
    links: [
      { label: "Fintech Roast", href: "/startup-roast/fintech" },
      { label: "Cybersecurity", href: "/startup-roast/cybersecurity" },
      { label: "vs. ChatGPT", href: "/vs/chatgpt-landing-page-audit" },
      { label: "vs. CRO Agencies", href: "/vs/cro-agency" },
    ],
  },
  {
    icon: BookOpen,
    eyebrow: "High-Intent Founder Guides",
    title: "Conversion playbooks & landing page reviews",
    body: "Zero-fluff checklists and growth toolkits engineered for SaaS founders, AI startups, developer tools, and indie hackers.",
    href: "/guides",
    cta: "Read CRO guides",
    links: [
      { label: "Roast My Startup", href: "/roast-my-startup" },
      { label: "Landing Page Review", href: "/startup-landing-page-review" },
      { label: "SaaS Feedback Tool", href: "/saas-feedback-tool" },
      { label: "Founder Tools", href: "/founder-tools" },
    ],
  },
  {
    icon: BadgeCheck,
    eyebrow: "Vertical Playbooks",
    title: "Audits tuned for how your buyers decide",
    body: "Developers, B2B VPs, and indie buyers judge pages completely differently. Pick your exact startup category for tailored leak checks.",
    href: "/for",
    cta: "Browse startup verticals",
    links: [
      { label: "SaaS Landing Pages", href: "/for/saas-landing-pages" },
      { label: "AI Startups", href: "/for/ai-startups" },
      { label: "Developer Tools", href: "/for/developer-tools" },
      { label: "Startup Growth Tools", href: "/startup-growth-tools" },
    ],
  },
];

async function safeCount() {
  try {
    return await roastCount();
  } catch {
    return 0;
  }
}

export default async function Home() {
  const count = await safeCount();

  return (
    <div className="relative min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            founderPersonSchema(),
            organizationSchema(),
            webSiteSchema(),
            softwareAppSchema(),
            howToSchema({
              name: "How to get an AI landing page roast in 45 seconds",
              description: "Audit any public startup landing page, uncover conversion blind spots, benchmark live competitors, and verify fixes.",
              totalTime: "PT45S",
              steps: STEPS.map((s) => ({ name: s.title, text: s.body })),
            }),
            faqPageSchema(FAQ_ITEMS),
          ],
        }}
      />

      <div className="absolute inset-x-0 top-0 z-20">
        <Nav />
      </div>

      <main id="main-content">
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="sky-hero relative overflow-hidden pt-16">
          <div className="relative z-10 mx-auto max-w-[680px] px-4 pb-[190px] pt-14 text-center sm:pb-[250px] sm:pt-20">
            <Mascot size={68} className="float mx-auto" />
            <h1 className="mt-5 text-[40px] font-semibold leading-[1.04] tracking-display text-ink sm:text-[58px]">
              Get your startup roasted.
            </h1>
            <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-relaxed text-ink/70 sm:text-[17.5px]">
              Paste your URL for a brutally honest AI landing page roast in 45 seconds. We audit your idea, copy, pricing, and design against the competitors who won—and the ones who died—then tell you exactly what to fix.
            </p>
            <div id="roast" className="mx-auto mt-8 max-w-[600px] scroll-mt-24">
              <RoastForm source="homepage_hero" />
            </div>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12.5px] font-medium text-ink/60">
              <span>✓ Free score &amp; Blind Spot #1</span>
              <span>✓ Live competitor teardown</span>
              <span>✓ Zero signup · 7-day guarantee</span>
            </p>
          </div>
          <CloudBank id="hero-clouds" className="pointer-events-none absolute inset-x-0 bottom-0 h-[230px] w-full sm:h-[330px]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-bg" aria-hidden="true" />
        </section>

        {/* ── Product shot ─────────────────────────────────── */}
        <section id="sample" aria-label="Sample landing page roast preview" className="relative z-10 -mt-10 scroll-mt-10 px-4 sm:-mt-16 sm:px-6">
          <SampleReport />
        </section>

        {/* ── Signals strip ────────────────────────────────── */}
        <section aria-labelledby="signals-heading" className="mx-auto mt-20 max-w-[1100px] px-4 sm:px-6">
          <div className="grid items-center gap-10 border-y border-line py-10 md:grid-cols-[1.6fr_1fr]">
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
              {SIGNALS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-ink/45">
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span className="text-[14.5px] font-semibold tracking-[-0.01em]">{label}</span>
                </div>
              ))}
            </div>
            <div>
              <h2 id="signals-heading" className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">
                40+ conversion signals checked on every landing page roast, across your homepage, pricing and about pages.
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">Built on what actually moves conversion, not on vibes.</p>
              <Link href="#report" className="mt-4 inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink ring-1 ring-line transition hover:bg-white">
                What you get
              </Link>
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────── */}
        <section id="how" aria-labelledby="how-heading" className="mx-auto max-w-[1100px] scroll-mt-10 px-4 py-24 sm:px-6 sm:py-32">
          <div className="max-w-[560px]">
            <p className="text-[13px] font-semibold text-[#2c5fa8]">How it works</p>
            <h2 id="how-heading" className="mt-2 text-[32px] font-semibold leading-[1.08] tracking-display sm:text-[42px]">
              Five seconds is all a visitor gives you. We use forty-five.
            </h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <div key={title} className="rounded-xl bg-white p-6 shadow-[0_1px_0_rgba(14,17,22,.04),0_12px_32px_-18px_rgba(30,60,110,.25)] ring-1 ring-line">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#eef4fd] text-[#2c5fa8]">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold tabular-nums text-faint">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Cloud band ───────────────────────────────────── */}
        <section className="sky-band relative h-[360px] overflow-hidden sm:h-[440px]" aria-label="Founder Roast philosophy">
          <CloudField
            id="band-clouds"
            preserve="xMidYMid slice"
            width={1600}
            height={440}
            className="drift absolute inset-0 h-full w-[calc(100%+60px)]"
            clusters={[
              { x: 90, y: 150, w: 380, h: 150, seed: 11, puffs: 7 },
              { x: 1540, y: 120, w: 380, h: 140, seed: 15, puffs: 6 },
              { x: 230, y: 440, w: 640, h: 210, seed: 16, puffs: 9 },
              { x: 800, y: 500, w: 760, h: 200, seed: 17, puffs: 10 },
              { x: 1380, y: 430, w: 660, h: 220, seed: 14, puffs: 9 },
            ]}
          />
          <div className="relative z-10 grid h-full place-items-start px-6 pt-[70px] text-center sm:pt-[90px]">
            <p className="mx-auto max-w-[720px] text-[26px] font-semibold leading-[1.15] tracking-display text-white drop-shadow-[0_2px_18px_rgba(30,70,140,.45)] sm:text-[38px]">
              Most startups don&apos;t have a product problem. They have a landing page problem.
            </p>
          </div>
        </section>

        {/* ── Feature panel (lazy-loaded client chunk) ─────── */}
        <section id="report" aria-label="Full roast report breakdown" className="mx-auto max-w-[1100px] scroll-mt-10 px-4 py-24 sm:px-6 sm:py-28">
          <FeaturePanel />
        </section>

        {/* ── Social Proof & Founder Turnarounds ───────────── */}
        <SocialProof />

        {/* ── Pricing ──────────────────────────────────────── */}
        <section id="pricing" aria-labelledby="pricing-heading" className="mx-auto max-w-[1100px] scroll-mt-10 px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 id="pricing-heading" className="text-[30px] font-semibold leading-[1.1] tracking-display sm:text-[38px]">
                Free to roast.
                <br />
                Cheap to fix.
              </h2>
              <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-muted">
                One payment, no subscription. Cheaper than one hour with a conversion consultant, and faster.
              </p>
              {count >= 25 && (
                <div className="mt-10">
                  <p className="text-[44px] font-semibold leading-none tracking-display">{count.toLocaleString()}+</p>
                  <p className="mt-2 text-[13.5px] text-muted">startups roasted so far</p>
                </div>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col rounded-xl bg-white p-6 ring-1 ring-line">
                <h3 className="text-[14px] font-semibold text-ink">Free roast</h3>
                <p className="mt-3 text-[40px] font-semibold leading-none tracking-display">Free</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[14px] text-ink-2">
                  {[
                    "Overall score + all 5 sub-score hooks",
                    "Your #1 blind spot with evidence & fix",
                    "1 full competitor teardown + Page vs page table",
                    "Shareable roast card · No signup",
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-faint" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <TrackedLink
                  href="#roast"
                  event="pricing_click"
                  eventProps={{ tier: "free", location: "pricing_card" }}
                  className="mt-8 rounded-full px-4 py-2.5 text-center text-[14px] font-medium text-ink ring-1 ring-line transition hover:bg-bg"
                >
                  Roast my site free
                </TrackedLink>
              </div>
              <div className="relative flex flex-col overflow-hidden rounded-xl bg-ink p-6 text-white">
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-60 blur-2xl"
                  style={{ background: "radial-gradient(circle, rgba(141,186,240,.45), transparent 65%)" }}
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between gap-2">
                  <h3 className="text-[14px] font-semibold">Full report</h3>
                  <span className="rounded-full bg-sky-2/15 px-2.5 py-0.5 text-[11.5px] font-medium text-sky-2 ring-1 ring-inset ring-sky-2/25">
                    Launch price
                  </span>
                </div>
                <p className="relative mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 leading-none">
                  {PRICE_USD_CENTS < 4500 && (
                    <span className="text-[22px] font-medium tracking-display text-white/40 line-through decoration-white/40" aria-label="Regular price $45">
                      $45
                    </span>
                  )}
                  <span className="text-[40px] font-semibold tracking-display">{PRICE_LABEL}</span>
                  <span className="text-[14px] font-normal text-white/50">one time</span>
                </p>
                <ul className="relative mt-6 flex-1 space-y-2.5 text-[14px] text-white/85">
                  {[
                    "Idea roast and the investor question",
                    "All 3 blind spots, with evidence & fixes",
                    "Teardown vs winners, lessons from failures",
                    "Feature gaps, 4 page scores & objections",
                    "Rewritten hero, AI Fix Prompt, growth plan & PDF",
                  ].map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-sky-2" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <TrackedLink
                  href="#roast"
                  event="pricing_click"
                  eventProps={{ tier: "full_report", price: PRICE_LABEL, location: "pricing_card" }}
                  className="relative mt-8 rounded-full bg-white px-4 py-2.5 text-center text-[14px] font-medium text-ink transition hover:bg-white/90"
                >
                  Start with a free roast
                </TrackedLink>
                <p className="relative mt-3 text-center text-[11.5px] leading-snug text-white/55">
                  7-day money-back guarantee if you don&apos;t get at least 3 actionable fixes you hadn&apos;t thought of.
                </p>
              </div>
              <div className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-white px-6 py-4 sm:col-span-2 sm:flex-row sm:items-center">
                <p className="text-[14px] font-semibold text-ink">
                  Fix check <span className="font-normal text-muted">· {RECHECK_LABEL}</span>
                </p>
                <p className="text-[13.5px] text-muted">Re-checks only your original findings. All fixed? {RECHECK_REFUND_LABEL} back.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Resource Hub (High-Intent SEO Internal Link Graph) ── */}
        <section aria-labelledby="resources-heading" className="mx-auto max-w-[1100px] px-4 py-24 sm:px-6 sm:py-28">
          <div className="max-w-[640px]">
            <p className="text-[13px] font-semibold text-[#2c5fa8]">Teardowns, free tools, launch checklists &amp; guides</p>
            <h2 id="resources-heading" className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-display sm:text-[36px]">
              Everything founders need to validate, launch, and convert.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {RESOURCE_HUBS.map(({ icon: Icon, eyebrow, title, body, href, cta, links }) => (
              <div key={title} className="flex flex-col justify-between rounded-xl bg-white p-6 ring-1 ring-line">
                <div>
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#2c5fa8]">
                    <Icon size={15} aria-hidden="true" />
                    <span>{eyebrow}</span>
                  </div>
                  <h3 className="mt-2.5 text-[17.5px] font-semibold tracking-[-0.015em] text-ink">
                    <Link href={href} className="hover:underline">
                      {title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{body}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-full border border-line bg-[#fafbfc] px-2.5 py-1 text-[11.5px] font-medium text-ink-2 transition-colors hover:border-ink/30 hover:text-ink"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link href={href} className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:underline">
                  {cta} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" className="mx-auto max-w-[1100px] scroll-mt-10 px-4 sm:px-6">
          <Faq />
        </section>

        {/* ── Final CTA ────────────────────────────────────── */}
        <section className="mx-auto max-w-[1100px] px-4 pt-24 sm:px-6 sm:pt-32">
          <div className="sky-card relative overflow-hidden rounded-2xl px-5 pb-[140px] pt-14 text-center sm:pb-[170px] sm:pt-20">
            <div className="relative z-10 mx-auto max-w-[560px]">
              <Mascot size={56} className="float mx-auto" />
              <h2 className="mt-4 text-[32px] font-semibold leading-[1.08] tracking-display text-ink sm:text-[44px]">Ready to stop leaking signups?</h2>
              <p className="mx-auto mt-3 max-w-[440px] text-[15px] text-ink/70">Paste your URL for a free score, Blind Spot #1, and live competitor teardown in 45 seconds.</p>
              <div className="mt-7">
                <RoastForm size="md" source="homepage_footer_cta" />
              </div>
            </div>
            <CloudBank id="cta-clouds" seed={21} className="pointer-events-none absolute inset-x-0 bottom-0 h-[170px] w-full sm:h-[230px]" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
