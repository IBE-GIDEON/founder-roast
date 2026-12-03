import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ReportView } from "@/components/report/ReportView";
import { absoluteUrl, articleSchema, breadcrumbSchema } from "@/lib/seo";
import { configuredSiteUrl, PRICE_LABEL, X_HANDLE } from "@/lib/site";
import { logoFor, toFreeReport, type Report } from "@/lib/types";

export const metadata: Metadata = {
  title: "Sample Full Startup Landing Page Roast · relaynote.io (58/100)",
  description:
    "Explore a complete, unlocked Founder Roast full report: idea roast, 3 blind spots, competitor teardown, feature gaps, startup graveyard, 4 page scores, buyer objections, growth plan, and rewritten hero.",
  alternates: { canonical: "/r/sample" },
  openGraph: {
    type: "article",
    url: absoluteUrl("/r/sample"),
    title: "Sample Full Startup Roast Report · relaynote.io (58/100)",
    description:
      "Inspect every single section of an unlocked Founder Roast conversion teardown before trying your own startup URL.",
  },
};

const SAMPLE_REPORT: Report = {
  id: "sample",
  url: "https://relaynote.io/",
  domain: "relaynote.io",
  createdAt: "2026-11-28T14:30:00.000Z",
  mode: "ai",
  company: "RelayNote",
  oneLiner: "AI sales call notes that auto-fill HubSpot and Salesforce deal fields after every Zoom or Meet call.",
  verdict: "Priced like Gong, reads like a beta",
  roast:
    "Your hero says 'The future of productivity' while Fathom gives away unlimited notes for free — nobody books a 30-minute demo to decode your headline.",
  overall: 58,
  category: "AI sales meeting notes",
  selfSignals: {
    pricing: ["$39/seat"],
    hasPricingPage: true,
    freeOffer: false,
    proof: 0,
    primaryCta: "Book a demo",
  },
  scores: {
    design: {
      score: 71,
      hook: "Clean layout, zero product visual",
      summary:
        "Typography and spacing feel calm and modern, but the hero burns 700px of prime viewport on an abstract gradient instead of showing a real call syncing into HubSpot.",
      issues: [
        "Above the fold contains only text and a gradient mesh — visitors scroll two full screens before seeing a single screenshot of the product.",
        "The 'How it works' section stacks 4 identical icon cards with 90-word paragraphs that read like release notes instead of scannable steps.",
        "7 of 12 product illustrations are missing alt text, and the hero loads 1.4 MB of unoptimized PNG mockups.",
      ],
      fixes: [
        "Replace the abstract hero gradient with a crisp 10-second loop: a Zoom call ending and HubSpot MEDDIC fields filling in automatically.",
        "Cut each 'How it works' card to a 5-word verb heading and one 15-word sentence.",
        "Convert mockups to WebP/AVIF, lazy-load below-the-fold frames, and add descriptive alt tags.",
      ],
    },
    trust: {
      score: 44,
      hook: "Zero proof anyone trusts you with calls",
      summary:
        "You ask sales teams to let a bot record their most sensitive prospect calls, yet the homepage has zero customer quotes, zero recognizable logos, and no security callout.",
      issues: [
        "No customer testimonials, quotes, or named companies anywhere on the homepage — only a vague 'Built for modern revenue teams' subline.",
        "Recording sales calls triggers immediate legal and InfoSec objections, yet we couldn't find any mention of SOC 2, GDPR, data retention, or opt-out controls on the homepage.",
        "The /about page lists no founders, faces, or company location, making a $39/seat commitment feel risky for a VP of Sales.",
      ],
      fixes: [
        "Place 3 short quotes from real sales leads right under the hero CTA with name, title, company, and one concrete stat (e.g. hours saved per rep).",
        "Add a dedicated 'Your calls stay private' trust strip above the fold covering encryption, zero model training on customer calls, and SOC 2/GDPR status.",
        "Add founder bios and a reply-to support address on /about so buyers know who stands behind the product.",
      ],
    },
    positioning: {
      score: 52,
      hook: "Hero sounds identical to Otter",
      summary:
        "Your strongest wedge — automatic bi-directional HubSpot and Salesforce field updates — is hidden in section five while your H1 recycles generic AI productivity jargon.",
      issues: [
        "H1 'The future of productivity for modern teams' could describe Notion, Linear, Slack, or Otter; a visitor cannot tell in 5 seconds this is built for B2B sales reps.",
        "Neither the hero nor the subheadline names the exact workflow pain you replace (reps spending Friday afternoons manually updating HubSpot deal stages).",
        "Competitors own clear angles — Fathom owns 'Free AI Notetaker' and Fireflies owns 'Search every conversation' — while RelayNote never states why a buyer should pick it over them.",
      ],
      fixes: [
        "Rewrite the H1 around the buried wedge: 'Never take call notes again. Your CRM updates itself.'",
        "Name the buyer and stack right in the subheadline: 'For B2B sales teams on HubSpot & Salesforce.'",
        "Add a 4-row 'RelayNote vs free notetakers' table explaining why generic transcripts still leave your CRM empty.",
      ],
    },
    revenue: {
      score: 68,
      hook: "'Book a demo' kills self-serve buyers",
      summary:
        "Pricing is transparently published at $39/seat on /pricing, but gating the entire product behind a calendar link filters out individual AEs who would otherwise champion you internally.",
      issues: [
        "The only hero CTA is 'Book a demo', asking for a 30-minute sales call before showing a single sample output or letting reps connect one test meeting.",
        "Homepage mentions no price at all while /pricing starts at $39/seat/mo — 2x Otter Pro and infinitely more than Fathom's free tier — with no ROI math justifying the premium.",
        "No risk-reversal next to the pricing CTA: no 14-day free trial, no '3 free calls, no credit card', and no monthly cancellation promise.",
      ],
      fixes: [
        "Launch a 3-call free trial (no credit card) with primary CTA 'Connect your next call free' and keep 'Book a demo' as the secondary link for 20+ seat teams.",
        "Add a 1-line price anchor on the homepage ('Starts at $39/seat · saves reps 4+ hrs/week of CRM admin') so buyers anchor on rep time, not Otter's $17 plan.",
        "Offer an interactive, zero-signup 'Watch a real call update HubSpot' sandbox directly in the hero.",
      ],
    },
  },
  blindSpots: [
    {
      title: "Your real differentiator is buried in section five",
      evidence:
        "Your H1 reads 'The future of productivity for modern teams', while paragraph eight quietly reveals 'zero-click HubSpot & Salesforce MEDDIC field writeback in 9 seconds'.",
      fix: "Promote automated CRM writeback into the H1 and hero visual — reps don't want another transcript inbox, they want empty CRM fields filled automatically.",
    },
    {
      title: "You ask for a 30-minute demo before showing one sample note",
      evidence:
        "Both hero and nav buttons say 'Book a demo', whereas Fathom ('Get Fathom Free') and Otter ('Start for Free') let reps see value on a live call in under two minutes.",
      fix: "Add an ungated interactive 'Sample call → HubSpot diff' preview in the hero and let solo reps run 3 free calls without talking to sales.",
    },
    {
      title: "Zero security proof on a tool that records confidential sales calls",
      evidence:
        "We found no mention of SOC 2, GDPR, encryption, or 'never trained on your calls' on the homepage, even though your /pricing page targets mid-market sales teams.",
      fix: "Put a compact security bar directly beneath the hero CTA stating your encryption, data-training policy, and compliance status.",
    },
  ],
  competitors: [
    {
      name: "Fathom",
      domain: "fathom.video",
      logo: logoFor("fathom.video"),
      headline: "Free AI Notetaker. Never take notes again.",
      description: "Free AI meeting assistant that records, transcribes, highlights, and summarizes your Zoom, Google Meet, and Teams calls.",
      signals: { pricing: ["$15/mo"], hasPricingPage: true, freeOffer: true, proof: 19, primaryCta: "Get Fathom Free" },
      pagesRead: ["/", "/pricing", "/features"],
    },
    {
      name: "Otter",
      domain: "otter.ai",
      logo: logoFor("otter.ai"),
      headline: "AI Meeting Agent for instant notes and action items",
      description: "Transcribe meetings in real time, capture slides, and chat with Otter AI across every recorded conversation.",
      signals: { pricing: ["$8.33/mo"], hasPricingPage: true, freeOffer: true, proof: 14, primaryCta: "Start for Free" },
      pagesRead: ["/", "/pricing"],
    },
    {
      name: "Fireflies",
      domain: "fireflies.ai",
      logo: logoFor("fireflies.ai"),
      headline: "Automate your meeting notes across every call",
      description: "Transcribe, summarize, search, and analyze team conversations with CRM integrations and talk-track analytics.",
      signals: { pricing: ["$10/mo"], hasPricingPage: true, freeOffer: true, proof: 16, primaryCta: "Get Started Free" },
      pagesRead: ["/", "/pricing", "/features"],
    },
  ],
  comparison: [
    {
      domain: "fathom.video",
      whyWinning:
        "A genuinely unlimited free recording tier turns individual reps into viral Trojan horses — every shared clip spreads Fathom inside buyer orgs.",
      theyDoBetter:
        "Leads with 'Free AI Notetaker. Never take notes again.' plus a 5.0 G2 badge and 'Get Fathom Free' above the fold — zero friction to try.",
      youDoBetter:
        "Your structured MEDDIC and custom-object CRM writeback goes much deeper for sales managers who care about clean HubSpot pipelines, not just transcripts.",
      steal: "Let solo AEs run 3 calls free with watermarked HubSpot syncs so bottom-up adoption sells the $39/seat team plan for you.",
    },
    {
      domain: "otter.ai",
      whyWinning:
        "Years of brand recognition and cross-functional horizontal distribution (students, PMs, journalists, and teams) keep acquisition costs low.",
      theyDoBetter:
        "Shows live transcript UI right in the hero and anchors entry pricing at $8.33/mo with an obvious 'Start for Free' path.",
      youDoBetter:
        "Otter is horizontal and generic; you can own B2B revenue teams specifically by speaking in deal stages, next steps, and forecast hygiene.",
      steal: "Put a live, real-looking sales call + populated HubSpot deal sidebar directly in your hero instead of abstract graphics.",
    },
    {
      domain: "fireflies.ai",
      whyWinning:
        "Deep integration marketplace (40+ CRMs, Slack, dialers) and searchable team workspaces make it sticky once a company archives 100+ calls.",
      theyDoBetter:
        "Displays customer logos, security badges (SOC 2 / HIPAA), and concrete integration icons immediately under the hero.",
      youDoBetter:
        "Fireflies feels bloated for lean 5–30 rep teams; you can win on 2-minute zero-config HubSpot setup and higher field accuracy.",
      steal: "Add a 'Works with Zoom, Meet, HubSpot & Salesforce' icon strip plus SOC 2 / privacy assurances directly under your primary CTA.",
    },
  ],
  idea: {
    score: 64,
    verdict: "Real CRM pain, brutal free-tier wedge",
    summary:
      "Sales leaders genuinely hate chasing reps to update HubSpot, and reps hate doing it — that's real willingness to pay. The trap is pitching yourself as 'AI meeting notes' where Fathom already reset consumer price expectations to $0.",
    problem:
      "Acute and weekly: B2B account executives lose 3–5 hours a week updating CRM fields, and VPs of Sales make forecast calls on stale deal data.",
    timing:
      "Strong tailwind — structured LLM extraction can now reliably map messy discovery calls into custom MEDDIC/SPICED fields, which wasn't dependable two years ago.",
    money:
      "$39/seat/mo is easily approved from a VP of Sales budget if you position as CRM hygiene & pipeline inspection (vs Gong at $100+/seat), not as a note taker (vs Otter at $10).",
    moat:
      "Thin today. Transcription is a commodity; defensibility comes from deep custom-object CRM mapping, deal-stage alerting, and historical pipeline workflows.",
    distribution:
      "Currently blocked by demo-only onboarding. Bottom-up rep trials plus HubSpot/Salesforce App Marketplace listings are the cleanest paths to your first 1,000 paying seats.",
    hardQuestion:
      "Fathom gives away unlimited AI call notes for free — why will a 12-person sales team pay you $39/seat before trying Fathom first?",
    risks: [
      "HubSpot and Salesforce are shipping native call-to-CRM AI features that could squeeze standalone wrappers.",
      "Demo-gated onboarding makes customer acquisition expensive while PLG rivals capture reps for free.",
      "Without visible SOC 2 / zero-training commitments, mid-market security reviews will stall deals in procurement.",
    ],
  },
  features: {
    yours: [
      "Zoom & Google Meet capture",
      "HubSpot field autofill",
      "Salesforce MEDDIC sync",
      "Slack deal alerts",
      "Action item extraction",
      "Speaker diarization",
      "Custom call templates",
    ],
    unique: ["Bi-directional HubSpot custom-object writeback", "Pre-call account brief pushed to Slack"],
    gaps: [
      {
        feature: "Self-serve free trial or free tier",
        who: ["Fathom", "Otter", "Fireflies"],
        why: "Sales reps test tools on their next call before asking a VP to buy — demo-only loses 90% of bottom-up evaluators.",
      },
      {
        feature: "Public security & SOC 2 trust center",
        who: ["Fireflies", "Fathom"],
        why: "Legal and IT block unvetted call-recording bots unless compliance and zero-training policies are clear upfront.",
      },
      {
        feature: "Cross-call deal timeline search",
        who: ["Fireflies", "Otter"],
        why: "Sales managers want to ask 'what objections came up across all lost Q3 deals?' rather than read single transcripts.",
      },
      {
        feature: "One-click clip sharing",
        who: ["Fathom"],
        why: "Sharing a 30-second buyer quote in Slack spreads the product organically to product and marketing teams.",
      },
    ],
  },
  graveyard: [
    {
      name: "Vowel",
      years: "2020–2024",
      what: "Browser-based video conferencing platform with built-in live transcription, search, and AI meeting summaries.",
      whyFailed:
        "Asking teams to abandon Zoom and Google Meet just to get better meeting notes created massive adoption friction; acquired by Zapier in 2024 and the standalone meeting app was sunsetted.",
      lesson:
        "Never ask buyers to replace core habits (Zoom/HubSpot). Win by sitting invisibly between the tools they already refuse to leave.",
    },
    {
      name: "x.ai",
      years: "2014–2021",
      what: "AI meeting assistant ('Amy' and 'Andrew') that scheduled meetings and coordinated calendars over email.",
      whyFailed:
        "High support and reliability costs collided with Calendly's zero-friction link model, leaving little room for a heavier paid workflow; acquired by Bizzabo and shut down in 2021.",
      lesson:
        "In crowded workflow tools, lowest-friction self-serve beats 'smarter AI' — remove the demo gate before scaling paid acquisition.",
    },
  ],
  objections: [
    {
      objection: "Why pay $39/seat when Fathom gives away unlimited AI call notes for free?",
      whyTheyThinkIt:
        "Your hero pitches generic productivity instead of CRM writeback, so buyers benchmark you against free meeting notetakers rather than pipeline tools.",
      suggestedCopy:
        "Free notetakers dump text into another inbox. RelayNote maps every discovery call straight into your custom HubSpot and Salesforce MEDDIC fields in 9 seconds — saving reps [4+ hrs/week] of Friday CRM admin.",
    },
    {
      objection: "Will InfoSec and Legal block a bot recording our confidential prospect calls?",
      whyTheyThinkIt:
        "The homepage has zero mention of SOC 2, GDPR, encryption, or data-training rules, even though mid-market sales calls contain NDAs and pricing terms.",
      suggestedCopy:
        "Built for strict security reviews: AES-256 encrypted, one-click prospect opt-out, configurable retention windows, and your call audio is never used to train external AI models.",
    },
    {
      objection: "Will auto-updating HubSpot overwrite carefully curated fields or mess up our pipeline?",
      whyTheyThinkIt:
        "Auto-writing directly to Salesforce and HubSpot sounds risky for RevOps teams without an approval mode or field-level audit trail.",
      suggestedCopy:
        "You control every field. Choose one-click rep approval or rules-based auto-sync, with every HubSpot update linked directly to the exact timestamped buyer quote.",
    },
    {
      objection: "Why do I have to sit through a 30-minute sales demo just to see what a note looks like?",
      whyTheyThinkIt:
        "Every CTA on the page says 'Book a demo' and no interactive sample output or self-serve trial is visible anywhere.",
      suggestedCopy:
        "Run your next 3 sales calls free in under 2 minutes — no credit card and no sales call required. Need 20+ seats or custom Salesforce objects? Book a 15-minute RevOps walkthrough.",
    },
  ],
  growth: [
    {
      title: "Reposition from 'AI notes' to 'self-updating CRM'",
      detail:
        "Move your buried HubSpot/Salesforce MEDDIC writeback into the H1 and hero visual. This immediately escapes price comparisons against Fathom ($0) and Otter ($8.33) and anchors you against Gong ($100+/seat).",
      impact: "high",
      effort: "low",
    },
    {
      title: "Add an ungated 3-call free trial beside 'Book a demo'",
      detail:
        "Every direct competitor offers instant self-serve signup. Giving individual AEs 3 free CRM-synced calls lets them prove time saved on Friday pipeline reviews and pull their manager into a team upgrade.",
      impact: "high",
      effort: "medium",
    },
    {
      title: "Publish 3 named sales-lead quotes + security trust strip above the fold",
      detail:
        "Trust is your lowest score (44/100). Put 3 customer quotes citing hours saved per rep alongside encryption, GDPR, and zero-LLM-training assurances right under the hero CTA.",
      impact: "high",
      effort: "low",
    },
    {
      title: "Launch 'RelayNote vs Fathom' and 'RelayNote vs Gong' comparison pages",
      detail:
        "Capture high-intent searchers comparing tools: position RelayNote as the sweet spot between free note takers that leave HubSpot empty and enterprise revenue suites that take 6 weeks to deploy.",
      impact: "high",
      effort: "low",
    },
    {
      title: "Embed a 1-click interactive 'Call → HubSpot diff' demo in the hero",
      detail:
        "Let visitors click through a real 45-second discovery call snippet and watch 6 HubSpot deal fields populate automatically without creating an account.",
      impact: "medium",
      effort: "medium",
    },
    {
      title: "Ship shareable 30-second buyer-quote clips with a subtle RelayNote link",
      detail:
        "Borrow Fathom's viral loop: when an AE drops a customer objection clip into Slack or Notion, product managers and founders see RelayNote in action and sign up organically.",
      impact: "medium",
      effort: "high",
    },
  ],
  rewrite: {
    headline: "Never take call notes again. Your CRM updates itself.",
    subheadline:
      "For B2B sales teams on HubSpot & Salesforce. RelayNote joins your Zoom and Meet calls, extracts MEDDIC fields, and updates every deal record in 9 seconds.",
    primaryCta: "Sync 3 calls free",
    secondaryCta: "Watch 45s demo",
    valueProps: [
      {
        title: "Zero Friday CRM admin",
        body: "Next steps, budget, blockers, and custom HubSpot properties populate automatically before you hang up.",
      },
      {
        title: "Forecasts you can trust",
        body: "Every CRM update links straight to the timestamped buyer quote so managers stop chasing reps for context.",
      },
      {
        title: "Built for InfoSec approval",
        body: "Encrypted in transit and at rest, one-click recording opt-out, and your calls are never used to train models.",
      },
    ],
    proofLine: "Trusted by [X] B2B sales teams saving [Y] hours of HubSpot admin per rep every week.",
    closingLine: "Run your next 3 sales calls free. No credit card, 2-minute HubSpot setup.",
  },
  site: {
    title: "RelayNote — The future of productivity for modern teams",
    description: "AI-powered meeting notes and workflow automation for fast-moving teams.",
    heroH1: "The future of productivity for modern teams",
    heroSubheadline: "AI-powered meeting notes and workflow automation built for modern revenue teams.",
    primaryCta: "Book a demo",
    favicon: null,
    xHandle: null,
    pagesCrawled: [
      "https://relaynote.io/",
      "https://relaynote.io/pricing",
      "https://relaynote.io/about",
      "https://fathom.video/",
      "https://otter.ai/",
      "https://fireflies.ai/",
    ],
  },
  trace: [
    { text: "Connected to relaynote.io", detail: "200 · 310 ms · 148 KB of HTML · HTTPS", level: "ok" },
    { text: "Reading your title and meta description", detail: "“AI-powered meeting notes and workflow automation for fast-moving teams.”", level: "ok" },
    { text: "Reading your hero headline", detail: "“The future of productivity for modern teams”", level: "warn" },
    { text: "Scanning section headings", detail: "6 sections, starting with “Work smarter on every call”", level: "ok" },
    { text: "Checking calls to action", detail: "Found 2: “Book a demo”, “Talk to sales”", level: "warn" },
    { text: "Looking for social proof", detail: "0 testimonial blocks · 0 logo images", level: "warn" },
    { text: "Confirming trust signals", detail: "privacy ✓ · terms ✓ · contact ✓ · no security badges found", level: "warn" },
    { text: "Reading your pricing page", detail: "/pricing · $39/seat, $79/seat", level: "ok" },
    { text: "Reading your about page", detail: "/about · “Our mission”", level: "ok" },
    { text: "Mapping your market", detail: "AI sales meeting notes · for remote b2b sales teams", level: "info" },
    { text: "Found 3 competitors", detail: "Fathom, Otter, Fireflies", level: "ok" },
    { text: "Reading Fathom's homepage", detail: "“Free AI Notetaker. Never take notes again.” · prices from $15/mo · free plan", level: "ok" },
    { text: "Reading Otter's homepage", detail: "“AI Meeting Agent for instant notes and action items” · prices from $8.33/mo · free plan", level: "ok" },
    { text: "Reading Fireflies's homepage", detail: "“Automate your meeting notes across every call” · prices from $10/mo · free plan", level: "ok" },
    { text: "Graveyard checked", detail: "2 confirmed shutdowns to learn from", level: "ok" },
    { text: "Writing your landing page rewrite", level: "ok" },
  ],
};

export default function SampleReportPage() {
  const base = configuredSiteUrl() || "https://founderroast.com";
  const shareUrl = `${base}/r/sample`;
  const tweet = `Check out what a full Founder Roast teardown looks like (58/100):\n\n“${SAMPLE_REPORT.roast}”\n\n${X_HANDLE ? `via @${X_HANDLE} ` : ""}`;

  const notice = (
    <div
      role="status"
      className="flex flex-col items-start justify-between gap-3 rounded-lg border border-[#cfe0f7] bg-[#f5f9ff] px-5 py-4 sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-2.5">
        <Sparkles size={16} className="mt-0.5 shrink-0 text-[#2c5fa8]" aria-hidden="true" />
        <p className="text-[13.5px] leading-relaxed text-[#1d3f73]">
          <span className="font-semibold">Sample unlocked full report.</span> Every section below is open so you can inspect the exact depth you get for your own startup ({PRICE_LABEL} one-time).
        </p>
      </div>
      <Link
        href="/#roast"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-ink px-3 text-[12.5px] font-medium text-white hover:bg-[#1f242c]"
      >
        Roast my site <ArrowRight size={13} aria-hidden="true" />
      </Link>
    </div>
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema({
              headline: "Sample Full Startup Landing Page Roast: RelayNote (58/100)",
              description: SAMPLE_REPORT.roast,
              path: "/r/sample",
              datePublished: "2026-11-28",
              keywords: ["sample landing page roast", "startup conversion teardown", "SaaS website audit example"],
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Examples", path: "/examples" },
              { name: "Sample full report", path: "/r/sample" },
            ]),
          ],
        }}
      />
      <ReportView
        free={toFreeReport(SAMPLE_REPORT)}
        full={SAMPLE_REPORT}
        price={PRICE_LABEL}
        shareUrl={shareUrl}
        tweet={tweet}
        notice={notice}
      />
      <div className="bg-bg">
        <Footer />
      </div>
    </>
  );
}
