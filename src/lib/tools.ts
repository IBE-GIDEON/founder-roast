export type ToolSlug = "headline-roaster" | "cta-grader" | "serp-preview" | "pricing-page-audit";

export interface MiniToolData {
  slug: ToolSlug;
  name: string;
  shortName: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroHeading: string;
  heroSubheading: string;
  howItScores: string[];
  examples: { before: string; after: string; note: string }[];
  faqs: [string, string][];
  relatedGuideSlug: string;
  relatedUseCaseSlug: string;
}

export const MINI_TOOLS: MiniToolData[] = [
  {
    slug: "headline-roaster",
    name: "Free Startup Headline Grader & Buzzword Detector",
    shortName: "Headline Roaster",
    badge: "Free Copy Tool",
    metaTitle: "Free Startup Headline Grader & Buzzword Detector (5-Second Test)",
    metaDescription:
      "Paste your landing page H1 to get an instant 0–100 score. Flags empty SaaS buzzwords, checks word count, specificity, and buyer clarity—then suggests sharper rewrites.",
    keywords: [
      "startup headline analyzer",
      "landing page headline grader",
      "saas headline roaster",
      "5 second test headline",
      "buzzword detector copywriting",
    ],
    heroHeading: "Test if your startup headline survives the 5-second rule.",
    heroSubheading:
      "Paste your H1 and optional subheadline below. Instantly spot empty SaaS clichés, measure clarity and specificity, and see how a cold buyer reads your hero.",
    howItScores: [
      "Buzzword penalty: flags hollow filler words like 'revolutionize', 'all-in-one', 'seamless', 'next-gen', 'AI-powered', and 'modern teams'.",
      "Word count & scan speed: rewards crisp 5–12 word H1s that register in under 3 seconds on mobile and desktop.",
      "Outcome & specificity: rewards concrete numbers, time savings, named workflows, or replaced incumbents.",
      "Buyer clarity: checks whether your H1 or subheadline explicitly names who the product is built for.",
    ],
    examples: [
      {
        before: "The all-in-one AI platform to supercharge modern teams",
        after: "Auto-fill HubSpot deal fields after every Zoom sales call",
        note: "Replaces 4 vague buzzwords with a named trigger, tool stack, and measurable workflow.",
      },
      {
        before: "Next-generation analytics for data-driven businesses",
        after: "See which landing page changes actually grow SaaS revenue",
        note: "Swaps abstract category jargon for the concrete outcome a founder cares about.",
      },
    ],
    faqs: [
      [
        "How long should a startup landing page H1 headline be?",
        "Aim for 5 to 12 words (roughly 35–75 characters). Shorter than 4 words is usually too vague; longer than 14 words turns into a paragraph visitors skip on mobile.",
      ],
      [
        "Why does the grader penalize words like 'AI-powered' or 'all-in-one'?",
        "Because thousands of competing startups open with those exact phrases. They consume prime above-the-fold pixels without telling a buyer what painful task you actually finish.",
      ],
      [
        "Is this headline grader really free with no signup?",
        "Yes—100% free, runs directly in your browser with zero login. When you're ready to audit your entire live page against direct competitors, paste your URL below.",
      ],
      [
        "What's the difference between this tool and a full Founder Roast?",
        "This tool grades your H1 and subheadline in isolation. A full Founder Roast crawls your live homepage, /pricing, and /features pages, benchmarks your live competitors, and audits 40+ conversion signals.",
      ],
    ],
    relatedGuideSlug: "above-the-fold-hero-formula",
    relatedUseCaseSlug: "saas-landing-pages",
  },
  {
    slug: "cta-grader",
    name: "Free Landing Page CTA Button Grader",
    shortName: "CTA Button Grader",
    badge: "Free Conversion Tool",
    metaTitle: "Free Landing Page CTA Button Grader & Friction Checker",
    metaDescription:
      "Score your primary landing page CTA button from 0–100. Detects high-friction demo traps, weak generic verbs, missing risk-reversal micro-copy, and generates stronger buttons.",
    keywords: [
      "cta button grader",
      "landing page cta analyzer",
      "call to action checker",
      "saas cta button examples",
      "improve landing page cta conversion",
    ],
    heroHeading: "Is your main CTA button quietly scaring visitors away?",
    heroSubheading:
      "Enter your primary button label and optional micro-copy underneath (like 'No credit card required'). Get an instant friction score and higher-converting button swaps.",
    howItScores: [
      "Friction check: flags high-commitment traps ('Book a demo', 'Contact sales', 'Submit', 'Learn more') that stall self-serve evaluators.",
      "Action verb clarity: rewards concrete first-person or outcome verbs ('Roast my site', 'Start free trial', 'Build my workflow').",
      "Button conciseness: ideal CTAs stay between 2 and 5 words so they pop on a single line across mobile screens.",
      "Risk-reversal micro-copy: checks whether supporting text underneath neutralizes credit-card, setup-time, or cancellation fears.",
    ],
    examples: [
      {
        before: "Submit / Contact Sales",
        after: "Sync 3 calls free · No credit card, 2-min HubSpot setup",
        note: "Replaces an ominous sales barrier with a zero-risk test drive and clear time-to-value.",
      },
      {
        before: "Learn More",
        after: "Get my free score in 45s",
        note: "Tells the visitor exactly what happens next and how little time it costs.",
      },
    ],
    faqs: [
      [
        "Why do 'Submit' and 'Learn more' score poorly?",
        "Because they describe effort or ambiguity instead of value. A strong button finishes the sentence 'I want to…' with the concrete outcome the visitor came for.",
      ],
      [
        "When is 'Book a demo' actually okay as a primary CTA?",
        "Mainly for $30k+/year enterprise deals with complex procurement—and even then, pairing it with an interactive product tour or sandbox dramatically boosts pipeline.",
      ],
      [
        "What is risk-reversal micro-copy?",
        "A short 5–10 word line placed right under your primary button that kills hesitation, such as 'Free forever tier · No credit card · Cancel anytime'.",
      ],
      [
        "Can Founder Roast check my real live CTA against my competitors' CTAs?",
        "Yes! Run a free URL roast below and we'll extract your actual hero CTA and place it side-by-side in a Page vs page table against your top live competitors.",
      ],
    ],
    relatedGuideSlug: "landing-page-roast-checklist",
    relatedUseCaseSlug: "b2b-startups",
  },
  {
    slug: "serp-preview",
    name: "Free Google SERP & Social Link Preview Tool",
    shortName: "Google SERP Preview",
    badge: "Free SEO Tool",
    metaTitle: "Free Google SERP Preview & Meta Title Pixel Checker (2026)",
    metaDescription:
      "Preview how your startup landing page looks on Google Desktop, Google Mobile, and X/social cards. Live pixel-width truncation checker + CTR tips, 100% free.",
    keywords: [
      "google serp preview tool",
      "meta title length checker",
      "meta description pixel checker",
      "google search snippet simulator",
      "seo title ctr checker",
    ],
    heroHeading: "Preview how your startup actually looks on Google Search.",
    heroSubheading:
      "Check if Google will chop your title tag or meta description mid-sentence—and test your click-through appeal on Desktop, Mobile, and social share cards before publishing.",
    howItScores: [
      "Title pixel & character budget: Google truncates desktop titles around ~580px (~55–60 characters). Stay crisp so your main value prop never gets cut off with '...'.",
      "Meta description budget: ideal descriptions land between 120 and 158 characters (~920px desktop / ~680px mobile) with an explicit reason to click.",
      "CTR hooks: checks for concrete numbers, outcomes, clear category terms, and brand consistency.",
      "URL cleanliness: short, readable slugs (like /examples/linear) earn higher trust and clicks than messy parameter strings.",
    ],
    examples: [
      {
        before: "Home | AcmeCorp",
        after: "AcmeCorp — Automated SOC 2 Compliance for Startups in 14 Days",
        note: "Turns a wasted 15-character brand-only title into a keyword-rich, benefit-led Google result.",
      },
      {
        before: "Welcome to AcmeCorp. We help teams succeed with innovative tools and workflows.",
        after: "Pass SOC 2 Type II without spreadsheets. Connects to AWS & GitHub in 10 minutes. Free readiness checklist inside.",
        note: "Replaces generic welcome text with concrete stack integrations, speed, and a clear click hook.",
      },
    ],
    faqs: [
      [
        "Does Google measure title tag limits in characters or pixels?",
        "Pixels—roughly 580–600px on desktop search results. Wide letters like 'W' and 'M' take more width than 'i' or 'l', which is why this simulator tracks both estimated pixels and character count.",
      ],
      [
        "Why does Google sometimes rewrite my meta description?",
        "If your meta description is too short, stuffed with keywords, or doesn't match the searcher's query intent, Google pulls a snippet from your page body instead. Writing a clear, query-aligned 135–155 char summary minimizes rewrites.",
      ],
      [
        "Does my favicon show up in Google search results?",
        "Only if you serve a real crawlable PNG/ICO icon in a multiple of 48px (such as 48×48 or 96×96). Inline data:image/svg+xml favicons are ignored by Google Search.",
      ],
      [
        "How does Founder Roast audit my live SEO and sharing tags?",
        "Paste your live URL into Founder Roast and we inspect your real title tag, meta description, H1 match, Open Graph setup, mobile readiness, and conversion copy all at once.",
      ],
    ],
    relatedGuideSlug: "competitor-comparison-pages",
    relatedUseCaseSlug: "indie-hackers",
  },
  {
    slug: "pricing-page-audit",
    name: "Interactive SaaS Pricing Page Audit Calculator",
    shortName: "Pricing Page Audit",
    badge: "Free Revenue Tool",
    metaTitle: "Free SaaS Pricing Page Audit Calculator & Conversion Checklist",
    metaDescription:
      "Score your SaaS pricing page across 12 revenue-critical checks: tier anchoring, annual toggle, risk reversal, enterprise CTA, and objection FAQ. Instant score & fixes.",
    keywords: [
      "saas pricing page audit",
      "pricing page checklist",
      "saas pricing page score calculator",
      "pricing page conversion optimization",
      "b2b saas pricing mistakes",
    ],
    heroHeading: "Grade your SaaS pricing page in 60 seconds.",
    heroSubheading:
      "Toggle each of the 12 high-impact conversion elements your pricing page currently has. Get an instant revenue-readiness score and your highest-leverage fixes.",
    howItScores: [
      "Tier clarity & anchoring: checks for 3–4 scannable tiers with one clearly highlighted recommended plan.",
      "Friction & risk reversal: checks for transparent entry prices, free trial/tier clarity, and guarantee/cancellation reassurance right beside the CTA.",
      "Value metric & comparison: verifies that each tier maps to a clear buyer persona and transparent value metric.",
      "Objection neutralization: checks for a dedicated pricing FAQ answering billing, seat changes, security, and refund fears.",
    ],
    examples: [
      {
        before: "Single 'Contact Us' wall with zero starting price or tier breakdown",
        after: "Starter ($29/mo) · Growth ($99/mo · Most Popular) · Enterprise (Custom) + 14-day free trial",
        note: "Self-serve tiers qualify buyers instantly and increase inbound enterprise demo quality at the same time.",
      },
      {
        before: "40-row feature matrix dumping internal feature names on every tier",
        after: "Top 5 outcome bullets per card + collapsible full feature comparison table underneath",
        note: "Cuts decision paralysis so visitors pick a plan in under 30 seconds.",
      },
    ],
    faqs: [
      [
        "How many pricing tiers should a SaaS startup have?",
        "Three core tiers (plus an optional free tier or Enterprise callout) is the proven sweet spot. Two tiers feel binary; five or more cause analysis paralysis.",
      ],
      [
        "Should I default my toggle to Annual or Monthly billing?",
        "Defaulting to Annual with a clear savings badge ('Save 20% — 2 months free') boosts cash flow, as long as you honestly display 'billed annually' right next to the monthly equivalent so buyers never feel tricked at checkout.",
      ],
      [
        "Should early-stage B2B startups publish prices publicly?",
        "Almost always yes. Hiding starting prices sends self-serve researchers straight to competitors who publish theirs transparently. Even an anchor like 'Starts at $99/mo' filters out non-buyers while keeping serious leads engaged.",
      ],
      [
        "Can Founder Roast crawl and critique my actual /pricing page?",
        "Yes! Founder Roast automatically crawls both your /pricing page and your live competitors' /pricing pages (with JS fallback for dynamic toggles) to benchmark your pricing positioning.",
      ],
    ],
    relatedGuideSlug: "saas-pricing-page-mistakes",
    relatedUseCaseSlug: "saas-landing-pages",
  },
];

export function getMiniTool(slug: string): MiniToolData | undefined {
  return MINI_TOOLS.find((t) => t.slug === slug);
}
