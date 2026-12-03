export interface UseCasePageData {
  slug: string;
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  heroHeading: string;
  heroSubheading: string;
  leaks: { title: string; detail: string }[];
  rewrites: { before: string; after: string; why: string }[];
  checks: string[];
  faqs: [string, string][];
  relatedTeardowns: string[];
  relatedGuides: string[];
}

export const USE_CASES: UseCasePageData[] = [
  {
    slug: "saas-landing-pages",
    label: "SaaS Landing Pages",
    title: "AI SaaS Landing Page Audit & Roast",
    metaTitle: "Free AI SaaS Landing Page Audit & Roast (45-Second Teardown)",
    metaDescription:
      "Get a brutally honest AI audit of your SaaS landing page in 45 seconds. Checks hero clarity, pricing page friction, live competitor positioning, social proof, and CTA leaks.",
    keywords: [
      "saas landing page audit",
      "saas landing page roast",
      "saas homepage critique",
      "saas conversion rate audit",
      "b2b saas landing page review",
    ],
    eyebrow: "Built for SaaS founders",
    heroHeading: "Find the exact leaks killing your SaaS signups.",
    heroSubheading:
      "Paste your SaaS URL. We crawl your homepage, /pricing, and /features pages, benchmark them live against your direct SaaS competitors, and give you copy-ready fixes in 45 seconds.",
    leaks: [
      {
        title: "Category slogans instead of workflow outcomes",
        detail: "Most SaaS heroes open with 'The modern platform for teams' while visitors leave in 5 seconds because they still don't know which legacy tool you replace.",
      },
      {
        title: "Pricing friction and silent free-tier confusion",
        detail: "Hiding starting prices behind 'Contact sales'—or burying your free trial off the hero—causes self-serve champions to bounce straight to a competitor.",
      },
      {
        title: "Zero switching-cost reassurance",
        detail: "SaaS buyers already have a messy workflow or incumbent tool. If your page never mentions import time, integrations, or cancellation terms, trials stall.",
      },
      {
        title: "Unanswered buyer objections above the fold",
        detail: "Security, team permissions, and 'why pay you instead of X?' go unanswered until a prospect leaves without clicking your CTA.",
      },
    ],
    rewrites: [
      {
        before: "The all-in-one operating system for modern revenue teams",
        after: "Auto-fill HubSpot & Salesforce deal fields after every Zoom call",
        why: "Replaces vague category jargon with a specific workflow, named stack, and immediate trigger.",
      },
      {
        before: "Get Started",
        after: "Connect your first workspace free",
        why: "Tells the SaaS visitor exactly what happens after clicking and removes credit-card fear.",
      },
      {
        before: "Trusted by growing companies worldwide",
        after: "Used by 420+ B2B ops teams to cut weekly reporting from 4 hours to 10 minutes",
        why: "Swaps generic praise for concrete buyer identity and a measurable outcome.",
      },
    ],
    checks: [
      "5-second positioning test against your top direct SaaS competitors",
      "Live crawl of your homepage, /pricing, /features, and /about pages",
      "Side-by-side Page vs page table comparing prices, free trials, proof, and main CTAs",
      "Feature gap audit grounded strictly in crawled competitor pages",
      "Desktop (1440×900) and mobile (390×844) visual fold inspection",
      "Copy-pasteable hero rewrite + AI Fix Prompt for Cursor, Claude, or v0",
    ],
    faqs: [
      [
        "How does Founder Roast audit a SaaS pricing page?",
        "We crawl both your homepage and dedicated /pricing page (including JS-rendered toggles via rendered fallback), compare your real tiers against live competitor pricing pages, and flag missing risk-reversal, hidden starting prices, or tier confusion.",
      ],
      [
        "Can I specify the exact SaaS competitors I want to compare against?",
        "Yes. Click '+ Know your top competitors?' in the form above and enter 1 to 3 rival domains. We crawl their live homepage, /pricing, and /features pages alongside yours.",
      ],
      [
        "Will it work if my SaaS site is built with Next.js, Framer, or Webflow?",
        "Yes. When raw HTML is thin or JavaScript-rendered, Founder Roast automatically switches to a rendered reader fallback so your hero, pricing tiers, and CTAs are scored accurately.",
      ],
      [
        "What happens after I ship the recommended SaaS landing page fixes?",
        "You can run a Fix Check that re-verifies ONLY your original findings (never inventing new nitpicks). Clear them all and we mark your site up to date and automatically refund half your Fix Check.",
      ],
    ],
    relatedTeardowns: ["linear", "cal-com", "notion"],
    relatedGuides: ["saas-pricing-page-mistakes", "landing-page-roast-checklist"],
  },
  {
    slug: "ai-startups",
    label: "AI Startups",
    title: "AI Startup Landing Page Roast & Positioning Audit",
    metaTitle: "AI Startup Landing Page Roast — Cut Through AI Wrapper Noise",
    metaDescription:
      "Stop sounding like every other AI tool. Roast your AI startup's landing page against live rivals to sharpen positioning, prove real differentiation, and lift signups.",
    keywords: [
      "ai startup landing page",
      "ai landing page audit",
      "ai product positioning",
      "ai wrapper differentiation",
      "ai startup website roast",
    ],
    eyebrow: "Built for AI startups",
    heroHeading: "Stop sounding like every other AI wrapper.",
    heroSubheading:
      "Buyers are blind to 'AI-powered' slogans. Paste your AI startup's URL to see whether strangers understand what you actually do, why ChatGPT can't replace you, and what's blocking trials.",
    leaks: [
      {
        title: "Interchangeable 'AI-powered' headlines",
        detail: "Phrases like 'Supercharge workflows with AI' or 'Your AI copilot' could describe 10,000 startups. Visitors bounce when they can't see the concrete input and output.",
      },
      {
        title: "Zero answer to 'Why not just paste this into ChatGPT?'",
        detail: "Every skeptical buyer asks this in the first 15 seconds. Most AI landing pages never show the workflow integration, structured output, or proprietary accuracy advantage.",
      },
      {
        title: "Abstract sparkle graphics instead of real outputs",
        detail: "Showing glowing purple gradients instead of a concrete before → after output makes buyers assume the product is an unpolished demo.",
      },
      {
        title: "Unaddressed data privacy & model-training fears",
        detail: "B2B buyers will not upload customer calls, code, or documents unless your page states clearly whether you train on their data and how it is protected.",
      },
    ],
    rewrites: [
      {
        before: "Supercharge your customer support with next-gen AI",
        after: "Resolve 62% of Shopify refund tickets automatically inside Zendesk",
        why: "Names the exact metric, vertical, and existing system instead of generic AI hype.",
      },
      {
        before: "Try Our AI Assistant",
        after: "Paste a URL · See your output in 30s",
        why: "Promises immediate tangible value before asking for an account.",
      },
      {
        before: "Enterprise-grade AI security",
        after: "Zero model training on your data · SOC 2 Type II · Delete anytime",
        why: "Directly neutralizes the #1 procurement objection for AI products.",
      },
    ],
    checks: [
      "Buzzword & generic AI cliché detection in your H1 and meta description",
      "Idea roast testing moat, defensibility vs frontier models, and buyer willingness to pay",
      "Live comparison against direct AI & incumbent competitors in your niche",
      "Unanswered buyer objections (privacy, hallucination accuracy, pricing vs ChatGPT)",
      "Concrete hero rewrite grounded in your real product copy (never generic templates)",
    ],
    faqs: [
      [
        "Why do most AI startup landing pages score low on positioning?",
        "Because they describe the technology ('AI-powered', 'agentic', 'LLM workflow') instead of the painful job they finish and why a general chat model can't do it reliably.",
      ],
      [
        "Does Founder Roast evaluate my AI startup's business moat too?",
        "Yes. The Idea Roast scores the business itself across problem pain, timing, monetization, moat against incumbents/foundation models, distribution, and the single hardest investor question.",
      ],
      [
        "Can I get a prompt to fix my landing page in Cursor or v0?",
        "Every full report includes a one-click 'Copy AI Fix Prompt (Cursor / Claude / v0)' preloaded with your current hero, rewritten copy, blind spots, and top fixes.",
      ],
      [
        "How long does the free AI startup roast take?",
        "About 45 seconds. You see every live crawl check, competitor read, and signal count stream in real time.",
      ],
    ],
    relatedTeardowns: ["vercel", "notion", "posthog"],
    relatedGuides: ["startup-positioning-test", "above-the-fold-hero-formula"],
  },
  {
    slug: "developer-tools",
    label: "Developer Tools",
    title: "Developer Tool & API Landing Page Audit",
    metaTitle: "Developer Tool & API Landing Page Audit — Built for Technical Buyers",
    metaDescription:
      "Developers close marketing fluff in 3 seconds. Audit your devtool, SDK, or API landing page for DX clarity, code proof, pricing transparency, and competitor gaps.",
    keywords: [
      "developer tool landing page",
      "devtool landing page audit",
      "api landing page critique",
      "developer marketing website review",
      "devtool homepage examples",
    ],
    eyebrow: "Built for devtools & APIs",
    heroHeading: "Pass the 3-second engineer sniff test.",
    heroSubheading:
      "Developers hate buzzwords, hidden pricing, and 'Book a demo' walls. Paste your devtool URL to audit DX clarity, docs/API proof, pricing transparency, and how you stack up against live rivals.",
    leaks: [
      {
        title: "Marketing adjectives instead of architecture & code",
        detail: "Engineers want to see 5 lines of real SDK code, latency/uptime numbers, and supported runtimes—not stock illustrations and 'seamless scale'.",
      },
      {
        title: "Gating API keys behind sales calls",
        detail: "Asking a developer to book a 30-minute discovery call before reading docs or testing a free sandbox kills bottom-up adoption.",
      },
      {
        title: "Ignoring usage-bill and lock-in anxiety",
        detail: "Devtools with usage pricing lose senior engineers unless spend caps, open standards, and self-hosting/exit paths are crystal clear.",
      },
      {
        title: "Missing operational trust cues",
        detail: "GitHub activity, status/uptime SLAs, p95 latency, SOC 2, and real engineering customer quotes matter 10x more than generic testimonials.",
      },
    ],
    rewrites: [
      {
        before: "Seamless cloud observability for modern engineering organizations",
        after: "Drop-in OpenTelemetry logs & traces — 10x cheaper than Datadog",
        why: "Speaks concrete protocols, names the incumbent, and states a verifiable economic wedge.",
      },
      {
        before: "Request Early Access",
        after: "Get free API key · 100k reqs/mo",
        why: "Shows instant self-serve access and exact free quota upfront.",
      },
      {
        before: "Built for scale and reliability",
        after: "99.99% uptime SLA · <18ms p95 edge latency · Zero vendor lock-in",
        why: "Gives skeptical staff engineers hard operational criteria they actually care about.",
      },
    ],
    checks: [
      "Detects developer proof signals (GitHub links, inline SVG logo walls, stats, compliance)",
      "Audits self-serve friction vs 'Book a demo' gates compared to top devtool rivals",
      "Mines real developer complaints about your competitors from Reddit, Hacker News & G2",
      "Reads your /pricing and /features pages alongside verified competitor pages",
      "Checks HTML payload weight, response speed, mobile layout, and share-card OG tags",
    ],
    faqs: [
      [
        "How is a developer tool landing page audit different from generic CRO?",
        "Generic CRO advice tells you to add popups and countdown timers—which developers despise. Founder Roast evaluates DX clarity, transparent usage pricing, self-serve API paths, operational proof, and exact competitor wedges.",
      ],
      [
        "Does it read inline SVG customer logo walls common on Tailwind/Next.js devtool sites?",
        "Yes. Our crawler detects inline SVG logo walls near 'Trusted by / Used by' strips while ignoring your own navbar and footer brand logo.",
      ],
      [
        "What if my devtool competes with huge incumbents like Datadog, Jira, or SendGrid?",
        "We compare your messaging directly against those incumbents' live pages and highlight the narrow, specific wedge where a lean team can steal buyers.",
      ],
      [
        "Is there a free score before paying?",
        "Yes — you get your overall score, all 5 sub-score hooks, Blind Spot #1, 1 full competitor teardown, and the Page vs page matrix completely free with no signup.",
      ],
    ],
    relatedTeardowns: ["resend", "linear", "posthog"],
    relatedGuides: ["competitor-comparison-pages", "social-proof-without-big-logos"],
  },
  {
    slug: "indie-hackers",
    label: "Indie Hackers & Micro-SaaS",
    title: "Landing Page Roast for Indie Hackers & Micro-SaaS",
    metaTitle: "Landing Page Roast for Indie Hackers & Micro-SaaS (Free Score)",
    metaDescription:
      "Built a great product but traffic isn't converting? Get a fast, brutally honest AI landing page roast for indie hackers and micro-SaaS founders — free score in 45 seconds.",
    keywords: [
      "indie hacker landing page roast",
      "micro saas landing page review",
      "solopreneur website audit",
      "roast my landing page",
      "startup website feedback tool",
    ],
    eyebrow: "Built for solo founders & micro-SaaS",
    heroHeading: "Shipped the product. Now fix why visitors aren't buying.",
    heroSubheading:
      "You've stared at your own landing page for three weeks—you can't see the blind spots anymore. Paste your URL for a blunt outside audit, rewritten hero copy, and an AI Fix Prompt you can paste straight into Cursor.",
    leaks: [
      {
        title: "Explaining features instead of the painful moment",
        detail: "Solo founders love describing what they coded ('dark mode, webhooks, CSV export') before telling a visitor what painful annoyance disappears in 5 minutes.",
      },
      {
        title: "Zero trust signals on a brand-new domain",
        detail: "Without a founder face, real product video, clear refund guarantee, or 2–3 early-user quotes, strangers hesitate to enter a credit card on a solo-built tool.",
      },
      {
        title: "Hiding pricing or under-explaining one-time vs subscription value",
        detail: "Micro-SaaS buyers decide fast when they see clear pricing and a no-risk guarantee right next to the hero CTA.",
      },
      {
        title: "Weak hero CTA asking for signup before showing value",
        detail: "Replacing 'Sign up' with a free preview, live sample, or outcome-driven button routinely doubles indie conversion rates.",
      },
    ],
    rewrites: [
      {
        before: "A simple clipboard manager built for Mac",
        after: "Find anything you copied last week in 0.2 seconds — 100% offline on Mac",
        why: "Turns a commodity label into a crisp speed + privacy benefit Mac users immediately pay for.",
      },
      {
        before: "Create Account",
        after: "Try live demo · No signup",
        why: "Eliminates friction for skeptical visitors arriving from X, Reddit, or Product Hunt.",
      },
      {
        before: "Affordable pricing for everyone",
        after: "$19 one-time · 7-day no-questions refund · Lifetime updates",
        why: "Removes subscription fatigue and purchase risk in one scannable line.",
      },
    ],
    checks: [
      "Spots blind spots you stopped noticing after building the product yourself",
      "Checks how to build instant trust even when you have zero famous customer logos",
      "Compares your micro-SaaS live against both indie rivals and bloated incumbents",
      "Generates a Before / After hero rewrite + 1-click Cursor / Claude / v0 fix prompt",
      "Produces a 1200×630 shareable roast card (and before → after glow-up card for X)",
    ],
    faqs: [
      [
        "Is this useful if I just launched and have zero testimonials yet?",
        "Yes. We specifically highlight founder-led trust fixes you can ship today without big logos—product proof visuals, transparent guarantees, founder story, and specific workflow metrics.",
      ],
      [
        "How much does it cost for a solo founder?",
        "Your score, all 5 sub-score hooks, Blind Spot #1, 1 full competitor teardown, and shareable roast card are 100% free. Unlocking the complete report + rewrite + AI Fix Prompt + PDF is a single one-time payment—no recurring subscription.",
      ],
      [
        "Can I share my before-and-after score jump on X / Build in Public?",
        "Yes! Every roast gets a 1200×630 share card, and once you fix the findings and run a Fix Check, your card upgrades to a celebratory 'Fixed! Before → After' glow-up card.",
      ],
      [
        "Do I need to install a script or create an account?",
        "No signup, no tracking script, no OAuth. Just paste your public URL and watch the audit run live.",
      ],
    ],
    relatedTeardowns: ["cal-com", "resend", "loom"],
    relatedGuides: ["social-proof-without-big-logos", "landing-page-roast-checklist"],
  },
  {
    slug: "pre-launch-waitlists",
    label: "Pre-Launch & Waitlists",
    title: "Pre-Launch & Waitlist Landing Page Audit",
    metaTitle: "Pre-Launch & Waitlist Landing Page Audit — Convert Early Traffic",
    metaDescription:
      "Launching on Product Hunt, X, or Hacker News soon? Roast your pre-launch or waitlist landing page in 45 seconds to fix vague pitches and maximize email signups.",
    keywords: [
      "waitlist landing page audit",
      "pre launch landing page critique",
      "product hunt landing page checklist",
      "coming soon landing page review",
      "startup launch page roast",
    ],
    eyebrow: "Built for upcoming launches",
    heroHeading: "Don't waste launch-day traffic on a confusing page.",
    heroSubheading:
      "You only get one first impression on Product Hunt, Hacker News, or X. Roast your pre-launch page now so visitors immediately understand what you're building and actually leave their email.",
    leaks: [
      {
        title: "Mysterious teaser headlines nobody decodes",
        detail: "Waitlist pages that say 'Something big is coming' or 'Reimagining work' convert under 2%. Early adopters only give their email when the exact payoff is obvious.",
      },
      {
        title: "No visual preview of the product",
        detail: "Even a single crisp screenshot, Loom GIF, or interactive mockup triples waitlist conversion compared to an email box on a gradient.",
      },
      {
        title: "No reason to join the waitlist TODAY",
        detail: "Without a launch-week perk (founding-member discount, early beta invite, free credits), visitors bookmark the tab and never return.",
      },
      {
        title: "Missing Open Graph share card for X & Product Hunt",
        detail: "Broken or missing og:image and meta descriptions make your launch link look amateur in every social feed and Slack share.",
      },
    ],
    rewrites: [
      {
        before: "The future of personal finance is coming soon. Join the waitlist.",
        after: "Spot forgotten SaaS subscriptions in your bank feed in 60 seconds",
        why: "Spells out the exact outcome and timeframe so readers immediately feel the itch.",
      },
      {
        before: "Join Waitlist",
        after: "Get early beta access + 50% off for life",
        why: "Gives launch-day readers an unmistakable incentive to enter their email now.",
      },
      {
        before: "Launching soon!",
        after: "Built by ex-Stripe engineers · Beta opens next Tuesday · 412 founders in line",
        why: "Replaces hollow hype with concrete credibility, date urgency, and real momentum.",
      },
    ],
    checks: [
      "5-second clarity test on your pre-launch headline, subheadline, and email CTA",
      "Checks og:image, meta description, mobile viewport, and page weight before launch day",
      "Validates the business idea itself (problem frequency, timing, monetization, moat)",
      "Benchmarks your pre-launch promise against live competitors already capturing your buyers",
      "Gives you a ready-to-paste hero rewrite before you post on Product Hunt or X",
    ],
    faqs: [
      [
        "Will Founder Roast work if my waitlist page has no pricing page yet?",
        "Yes! Our crawler accurately distinguishes pre-launch/waitlist pages from hidden-pricing SaaS sites and focuses on clarity, email-capture friction, proof, and positioning against existing alternatives.",
      ],
      [
        "Does it check my Open Graph share preview before I post on X?",
        "Yes — we check your title, meta description, og:image, mobile viewport tag, and HTML weight so your launch links render cleanly everywhere.",
      ],
      [
        "Can I re-check my page right before launch after making edits?",
        "Yes. Ship your hero and waitlist updates, then run a Fix Check to verify every finding is cleared before launch day.",
      ],
      [
        "How fast can I get feedback before my Product Hunt launch?",
        "Under one minute from pasting your URL to seeing your score, blind spots, and rewritten hero.",
      ],
    ],
    relatedTeardowns: ["resend", "linear", "loom"],
    relatedGuides: ["above-the-fold-hero-formula", "startup-positioning-test"],
  },
  {
    slug: "b2b-startups",
    label: "B2B Startups",
    title: "B2B Landing Page CRO & Messaging Audit",
    metaTitle: "B2B Landing Page CRO & Messaging Audit — Fix Pipeline Leaks",
    metaDescription:
      "Paid traffic hitting your B2B site without booking demos or trials? Run an AI B2B landing page audit checking positioning, enterprise trust, buyer objections, and competitor proof.",
    keywords: [
      "b2b landing page audit",
      "b2b cro audit",
      "b2b website messaging review",
      "b2b conversion optimization tool",
      "b2b startup homepage critique",
    ],
    eyebrow: "Built for B2B growth & founders",
    heroHeading: "Turn skeptical B2B visitors into pipeline.",
    heroSubheading:
      "B2B buyers open four competitor tabs side by side before ever talking to sales. Paste your URL to see how your headline, proof, pricing, and objections compare to the rivals they're opening right now.",
    leaks: [
      {
        title: "Selling features instead of ROI and buyer urgency",
        detail: "VPs and department heads buy to fix an expensive, visible metric (pipeline velocity, compliance risk, engineering hours)—not to add another dashboard.",
      },
      {
        title: "Missing procurement & security proof",
        detail: "B2B champions can't share your link internally when SOC 2, GDPR, SSO, customer case studies, and implementation timelines are nowhere to be found.",
      },
      {
        title: "Demo-only friction with zero product proof",
        detail: "Demanding a 30-minute sales call before showing a real product screenshot, sample output, or starting price tier drives away 80%+ of evaluators.",
      },
      {
        title: "No direct contrast with the status quo or named rivals",
        detail: "If your homepage never explains why a team should switch off spreadsheets or the legacy incumbent, buyers default to doing nothing.",
      },
    ],
    rewrites: [
      {
        before: "Empower your finance team with intelligent automation",
        after: "Close monthly books 4 days faster without hiring another controller",
        why: "Speaks directly to CFO budget outcomes instead of generic empowerment buzzwords.",
      },
      {
        before: "Book a Demo",
        after: "See a 2-min interactive tour · Or book a demo",
        why: "Captures self-serve evaluators while still routing enterprise buyers to sales.",
      },
      {
        before: "Secure and compliant",
        after: "SOC 2 Type II · GDPR · SAML SSO · Live in under 48 hours",
        why: "Hands internal champions the exact procurement facts they need to forward your link.",
      },
    ],
    checks: [
      "Compares your B2B positioning, proof signals, and CTAs live against verified competitors",
      "Surfaces real customer frustrations about your rivals from Reddit, HN, and G2",
      "Lists 3–5 unanswered B2B buyer objections with copy-ready neutralization blocks",
      "Identifies feature gaps grounded strictly in crawled competitor /features & /pricing pages",
      "Exports a clean multi-page PDF you can share directly with your co-founder or marketing team",
    ],
    faqs: [
      [
        "How does Founder Roast compare to hiring a B2B CRO agency?",
        "A B2B CRO audit typically costs $2,500–$10,000 and takes two weeks. Founder Roast crawls your site and live competitors in 45 seconds and delivers a concrete teardown, buyer objection list, rewritten hero, and PDF for a small one-time fee.",
      ],
      [
        "Can I export the audit as a PDF for my team or board?",
        "Yes. Every full report includes a clean, print-ready multi-page PDF with your cover score summary, Page vs page competitor table, visual inspection, buyer objections, growth plan, and rewrite.",
      ],
      [
        "Does it work for B2B sites whose pricing is 'Contact sales'?",
        "Yes. We evaluate whether your demo CTA is earned with enough product visuals, ROI math, and security proof—and contrast your conversion path directly against competitors.",
      ],
      [
        "How accurate are the competitor comparisons?",
        "Every competitor is strictly verified (4+/5 direct substitutability), crawled live across homepage + /pricing + /features, and guarded by deterministic price and feature-gap validators so nothing is hallucinated from memory.",
      ],
    ],
    relatedTeardowns: ["stripe", "linear", "loom"],
    relatedGuides: ["competitor-comparison-pages", "saas-pricing-page-mistakes"],
  },
];

export function getUseCase(slug: string): UseCasePageData | undefined {
  return USE_CASES.find((u) => u.slug === slug);
}
