export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  example?: { before: string; after: string };
}

export interface ConversionGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  publishedAt: string;
  intro: string;
  sections: GuideSection[];
  faqs: [string, string][];
  relatedTeardowns: string[];
  relatedUseCaseSlug: string;
}

export const GUIDES: ConversionGuide[] = [
  {
    slug: "landing-page-roast-checklist",
    title: "The 40-Point Startup Landing Page Roast Checklist",
    metaTitle: "40-Point Startup Landing Page Roast Checklist (2026 CRO Guide)",
    metaDescription:
      "Audit your startup landing page like a conversion copywriter. The exact 40-point checklist covering hero clarity, trust proof, pricing friction, mobile UX, and positioning.",
    keywords: [
      "landing page roast checklist",
      "startup landing page checklist",
      "landing page audit checklist",
      "saas conversion checklist",
      "website critique checklist",
    ],
    category: "Conversion Audit",
    readTime: "7 min read",
    publishedAt: "2026-12-01",
    intro:
      "Most startup landing pages don't fail because the product is weak. They fail because the founder has stared at the same headline for three months and stopped seeing what a cold visitor sees in five seconds. Use this 40-point roast checklist—the exact framework behind Founder Roast—to spot every leak before spending another dollar on ads or launch day.",
    sections: [
      {
        id: "positioning",
        heading: "1. Positioning & 5-Second Hero Clarity (10 checks)",
        paragraphs: [
          "Open your homepage in an incognito window, count to five, and close the tab. If a stranger cannot answer who it is for, what painful job it finishes, and why it beats what they use today, nothing below the fold matters.",
        ],
        bullets: [
          "H1 states a concrete outcome or workflow, not a vague category slogan ('The future of work').",
          "Target buyer is named explicitly in the H1 or first sentence of the subheadline.",
          "Zero empty buzzwords ('revolutionize', 'seamless', 'next-gen', 'all-in-one', 'supercharge').",
          "Page explicitly contrasts your approach against the status quo (spreadsheets, manual work, or a named incumbent).",
          "Subheadline fits in two clean lines (under 28 words) without jargon only insiders know.",
          "Meta title and meta description match the hero promise so Google/X clickers don't experience message whiplash.",
          "Every H2 section heading communicates a distinct benefit rather than generic labels like 'Features' or 'Solutions'.",
          "Product category is obvious without watching a 4-minute explainer video.",
          "One unmistakable 'why us' differentiator sits in the top two screens—not buried in paragraph nine.",
          "Clearly implies who the product is NOT for so ideal buyers feel seen immediately.",
        ],
        example: {
          before: "The intelligent platform that empowers modern teams to work faster",
          after: "Auto-fill HubSpot deal fields after every Zoom call — zero manual CRM admin",
        },
      },
      {
        id: "design",
        heading: "2. Visual Hierarchy, Speed & Mobile Fold (10 checks)",
        paragraphs: [
          "Visitors judge product quality from landing page polish in 50 milliseconds. Sloppy mobile spacing, bloated scripts, or abstract art instead of real product UI silently taxes every click.",
        ],
        bullets: [
          "Primary CTA button is 100% visible above the fold on both desktop (1440×900) and mobile (390×844).",
          "Hero displays the actual product UI, interactive widget, or concrete output—not an abstract gradient blob.",
          "Single H1 on the page with clear visual size contrast over H2s and body copy.",
          "Viewport meta tag is set cleanly and zero horizontal overflow occurs on 390px mobile screens.",
          "Images have descriptive alt text, modern compression (WebP/AVIF), and lazy loading below the fold.",
          "HTML payload stays lean (<400 KB) with under 2–3 font families loaded cleanly.",
          "Navigation bar has 5 or fewer focused links so visitors aren't distracted out of the conversion path.",
          "Open Graph (og:image) and Twitter card tags render a crisp 1200×630 share preview.",
          "Each section uses generous whitespace and scannable 2–3 line blocks instead of walls of text.",
          "Contrast between text and background passes easy skimming in bright daylight on mobile.",
        ],
      },
      {
        id: "trust",
        heading: "3. Trust, Social Proof & Credibility Cues (10 checks)",
        paragraphs: [
          "Asking strangers for their email, OAuth access, or credit card without proof is asking them to gamble their reputation. Trust signals must appear right beside your calls to action—not hidden at the bottom.",
        ],
        bullets: [
          "At least one concrete trust cue (user quote, logo strip, live metric, or guarantee) sits right under the hero CTA.",
          "Testimonials include real names, roles, companies, and one specific outcome—never anonymous 'Great product!' blurbs.",
          "Customer logo strips use crisp, legible marks with context ('Trusted by product teams at…').",
          "Specific usage numbers ('14,200 teams', '99.99% uptime', '4.9/5 on G2') replace vague claims ('thousands of happy users').",
          "Security, encryption, privacy, and zero-training policies are stated plainly if you handle user data.",
          "Valid HTTPS across all pages with clean custom domain and favicon.",
          "Accessible Privacy Policy and Terms of Service links exist in the footer.",
          "Real human contact path (reply-to email, founder name, or live support) is easy to find.",
          "An /about or founder note shows real people stand behind the software.",
          "External validation (GitHub stars, G2/Product Hunt reviews, or public sample outputs) backs up your claims.",
        ],
      },
      {
        id: "revenue",
        heading: "4. Revenue Path, Pricing & Objection Handling (10 checks)",
        paragraphs: [
          "Even fascinated visitors bounce when the next step feels risky, expensive, or mysterious. Your conversion path should answer every practical money question before the buyer hesitates.",
        ],
        bullets: [
          "Primary hero CTA describes the value unlocked ('Get my free score', 'Start free trial'), not just 'Submit' or 'Learn more'.",
          "Secondary CTA offers a low-friction preview ('See live sample', 'Watch 60s demo') for cautious evaluators.",
          "Pricing is visible on the homepage or linked clearly in the top nav—never a total mystery.",
          "Plans explain clearly who each tier is built for (Solo vs. Team vs. Enterprise) with transparent billing intervals.",
          "Clear risk-reversal sits directly next to the buy/signup button (free tier, 14-day trial, no credit card, or money-back guarantee).",
          "Top 3 buyer objections (switching cost, learning curve, comparison vs. cheaper rivals) are answered explicitly.",
          "CTA is repeated cleanly at the bottom of the page after proof and FAQ.",
          "FAQ tackles practical buying questions (refunds, currency/billing, cancellation, setup time) without fluff.",
          "Email capture or free preview retains the 95% of visitors who aren't ready to pay on visit one.",
          "No broken checkout buttons, dead links, or conflicting prices between the homepage and /pricing.",
        ],
      },
    ],
    faqs: [
      [
        "How many of these 40 checks do I need to pass for a strong conversion rate?",
        "Fixing the top 5 leaks—usually a clearer H1, visible product UI, one proof strip above the fold, transparent pricing, and a stronger CTA—typically drives 80% of the conversion lift.",
      ],
      [
        "Can I automate this entire 40-point landing page roast?",
        "Yes. Paste your URL into Founder Roast and we check all 40+ signals live across your homepage, /pricing, /features, and /about pages in 45 seconds.",
      ],
    ],
    relatedTeardowns: ["linear", "stripe", "vercel"],
    relatedUseCaseSlug: "saas-landing-pages",
  },
  {
    slug: "above-the-fold-hero-formula",
    title: "Above-the-Fold Hero Formula: 5-Second Headline & CTA Guide",
    metaTitle: "Above-the-Fold Hero Formula — Write Startup Headlines That Convert",
    metaDescription:
      "Learn the 4-part startup hero formula (H1, subheadline, value-first CTA, and product visual) with real before-and-after examples that pass the 5-second test.",
    keywords: [
      "above the fold hero formula",
      "startup landing page headline examples",
      "saas hero section best practices",
      "landing page cta copy",
      "5 second test landing page",
    ],
    category: "Hero Copywriting",
    readTime: "6 min read",
    publishedAt: "2026-12-01",
    intro:
      "Over 60% of landing page visitors never scroll past the first screen. If your hero section forces them to decode clever wordplay or hunt for what your product actually looks like, your conversion rate is capped before your best features ever appear.",
    sections: [
      {
        id: "four-parts",
        heading: "The 4 elements every high-converting hero needs",
        paragraphs: [
          "Across thousands of startup teardowns, the highest-scoring hero sections stick to four disciplined building blocks—nothing more, nothing less:",
        ],
        bullets: [
          "Outcome Headline (6–10 words): [Concrete result] for [specific buyer] or without [hated pain].",
          "Mechanism Subheadline (15–26 words): Explains HOW you deliver that outcome and what legacy workflow you replace.",
          "Low-Friction Primary CTA + Risk Reversal: Action + outcome ('Roast my site free') paired with 4–6 words removing fear ('No signup · 45 seconds').",
          "Real Product Proof Visual: Actual UI screenshot, live interactive preview, or crisp before/after output—visible without scrolling.",
        ],
      },
      {
        id: "headline-formulas",
        heading: "3 proven startup H1 formulas (with before & afters)",
        paragraphs: [
          "When founders write headlines, they default to describing their vision ('Reimagining team collaboration'). Buyers don't buy visions; they buy relief from a recurring headache. Try one of these three structures instead:",
        ],
        bullets: [
          "Formula A — [Job done] without [hated chore]: 'Close monthly books in 2 days without chasing receipts.'",
          "Formula B — [Category] built specifically for [narrow buyer]: 'Email API built for developers' (Resend).",
          "Formula C — Replace [incumbent/old way] with [10x edge]: 'Drop-in OpenTelemetry logs at 1/10th Datadog's bill.'",
        ],
        example: {
          before: "Unlock the power of data-driven customer engagement",
          after: "Turn churned Stripe trials into paying customers with automated 1-click winback emails",
        },
      },
      {
        id: "cta-upgrade",
        heading: "Upgrade your primary CTA from 'Sign up' to an outcome",
        paragraphs: [
          "'Sign up', 'Get started', and 'Submit' describe work the user has to do. High-converting buttons describe the value the user receives 30 seconds after clicking.",
          "Pair your primary button with a secondary 'See live example' or 'Watch 60s tour' link so skeptical buyers have a safe next click instead of hitting the Back button.",
        ],
        example: {
          before: "Book a Demo",
          after: "Connect 1 test call free · Or book a demo",
        },
      },
    ],
    faqs: [
      [
        "How long should a startup landing page H1 headline be?",
        "Aim for 5 to 10 words (roughly 35–70 characters). Short enough to scan in one glance on mobile without wrapping into 5 lines, yet specific enough to name the outcome.",
      ],
      [
        "Should I put an email input directly in the hero or a button?",
        "If users can get instant value from one input (like pasting a URL or entering a work email for a live sandbox), an inline input converts dramatically better than redirecting to a blank signup form.",
      ],
    ],
    relatedTeardowns: ["resend", "linear", "loom"],
    relatedUseCaseSlug: "pre-launch-waitlists",
  },
  {
    slug: "saas-pricing-page-mistakes",
    title: "9 SaaS Pricing Page Mistakes Quietly Killing Conversions",
    metaTitle: "9 SaaS Pricing Page Mistakes Killing Your Conversions (With Fixes)",
    metaDescription:
      "Pricing pages are the highest-intent page on your SaaS site. Fix these 9 common pricing page mistakes—from hidden prices to missing risk reversal and messy tier math.",
    keywords: [
      "saas pricing page mistakes",
      "saas pricing page best practices",
      "pricing page conversion optimization",
      "should saas hide pricing",
      "pricing tier copywriting",
    ],
    category: "Revenue & Pricing",
    readTime: "6 min read",
    publishedAt: "2026-12-01",
    intro:
      "When a visitor clicks 'Pricing', they have already decided your problem is worth solving. Losing them on the pricing page is the most expensive leak in SaaS—and yet almost every early startup makes at least three of these nine mistakes.",
    sections: [
      {
        id: "visibility",
        heading: "1–3: Hiding prices, anchoring wrong, and mystery tiers",
        paragraphs: [
          "Unless every deal requires custom enterprise procurement starting above $50k/year, hiding your starting price behind 'Contact sales' filters out 70%+ of high-intent buyers who simply assume you're overpriced.",
        ],
        bullets: [
          "Mistake 1 — Zero price mention on the homepage: Add at least a crisp 'Starts at $19/mo · Free tier included' anchor near your main CTA.",
          "Mistake 2 — Four or five nearly identical tiers: Stick to 2–3 clear tiers anchored to buyer stage (Solo, Team, Scale) so choice paralysis disappears.",
          "Mistake 3 — Calling plans 'Bronze / Silver / Gold' instead of naming who each tier is for ('For solo founders', 'For 5–25 person teams').",
        ],
      },
      {
        id: "friction",
        heading: "4–6: Surprise usage bills, hidden add-ons, and zero risk-reversal",
        paragraphs: [
          "Pricing hesitation is almost always fear of making a mistake—getting locked into an annual plan, triggering a surprise overage bill, or paying for seats nobody uses.",
        ],
        bullets: [
          "Mistake 4 — No risk-reversal beside the Buy button: Always place '14-day free trial · No credit card · Cancel in 1 click' or a clear 7-day guarantee directly beneath the CTA.",
          "Mistake 5 — Usage-based pricing with no spend cap: Developers and founders avoid metered tools unless you reassure them hard billing limits exist.",
          "Mistake 6 — Defaulting to Annual billing without clearly showing the true monthly total: Confusing '$19/mo (billed annually)' fine print breeds distrust.",
        ],
        example: {
          before: "Pro Plan — $29/mo* (*billed annually, AI add-on sold separately)",
          after: "Team — $29/mo per seat (all AI features included · cancel anytime · 14-day free trial)",
        },
      },
      {
        id: "objections",
        heading: "7–9: Missing pricing FAQ, no ROI math, and broken comparison context",
        paragraphs: [
          "Your pricing page should double as your best closer. Anchor your monthly fee against the painful cost of doing nothing—or the much higher incumbent you replace.",
        ],
        bullets: [
          "Mistake 7 — Pricing in a vacuum without ROI framing ('Cheaper than one hour of agency consulting' or 'Replaces $400/mo in stacked tools').",
          "Mistake 8 — Skipping a pricing-specific FAQ answering refunds, team seat changes, data export, and invoicing.",
          "Mistake 9 — Ignoring what direct competitors charge on their live pricing pages, leaving you accidentally priced 3x higher with weaker visible proof.",
        ],
      },
    ],
    faqs: [
      [
        "Should early-stage SaaS startups show pricing on the homepage?",
        "Yes—showing either a compact pricing section or a clear starting price anchor on the homepage boosts qualified signups and eliminates price-shock bounces.",
      ],
      [
        "How does Founder Roast verify pricing against my competitors?",
        "Founder Roast crawls your homepage + /pricing page AND each verified competitor's live /pricing page (stripped of crossed-out prices and demo mockups) to build an accurate Page vs page matrix.",
      ],
    ],
    relatedTeardowns: ["posthog", "stripe", "notion"],
    relatedUseCaseSlug: "saas-landing-pages",
  },
  {
    slug: "social-proof-without-big-logos",
    title: "How to Build Landing Page Trust & Social Proof Without Big Logos",
    metaTitle: "Landing Page Trust & Social Proof Without Enterprise Logos (Founder Guide)",
    metaDescription:
      "Early-stage startup with zero Fortune 500 logos? Here are 7 concrete, authentic ways to build high-converting landing page trust and credibility from day one.",
    keywords: [
      "social proof without customers",
      "early stage startup landing page trust",
      "landing page credibility signals",
      "saas social proof examples",
      "how to build trust on a landing page",
    ],
    category: "Trust & Proof",
    readTime: "5 min read",
    publishedAt: "2026-12-01",
    intro:
      "Every CRO blog tells you to 'add a Fortune 500 logo wall and 20 G2 reviews.' That advice is useless when you launched last week. The good news: buyers don't actually need famous logos to trust you—they need concrete evidence that the product works, a real human stands behind it, and trying it carries zero downside.",
    sections: [
      {
        id: "show-the-work",
        heading: "1. Replace logos with undeniable product proof",
        paragraphs: [
          "A crisp, unedited live output beats ten generic quotes. If visitors can inspect a real sample report, run a 30-second live demo, or watch an unscripted 45-second Loom of the product solving a real case, skepticism drops immediately.",
        ],
        bullets: [
          "Embed a complete, unlocked sample output ('Inspect a real sample report') right on the homepage.",
          "Show a concrete Before → After comparison using real data instead of placeholder Lorem Ipsum.",
          "Publish verifiable benchmarks (speed in milliseconds, hours saved, cost reduction math).",
        ],
      },
      {
        id: "founder-transparency",
        heading: "2. Put a real founder face, story, and reply-to email on the page",
        paragraphs: [
          "Anonymous SaaS sites feel like fly-by-night templates. Putting your actual name, face, X/LinkedIn profile, and a 3-sentence 'Why I built this' note immediately separates you from faceless AI clones.",
        ],
        bullets: [
          "Add a short founder note near pricing explaining the exact pain that led you to build the tool.",
          "Show a real support email, live changelog, and clear Privacy Policy + Terms links.",
          "Pair your paid button with a blunt, specific guarantee ('7-day full refund if you don't get 3 actionable fixes').",
        ],
        example: {
          before: "Trusted by innovative teams everywhere (stock avatars)",
          after: "Built by Gideon · Try a complete live sample first · 7-day no-questions refund",
        },
      },
      {
        id: "early-quotes",
        heading: "3. Turn 3 beta-user DMs into high-trust micro-testimonials",
        paragraphs: [
          "One specific DM from a real indie founder ('Fixed the 3 pricing leaks it flagged and doubled trial starts this week — Maya, Founder at Acme') outperforms fake-looking 5-star carousels every single time. Ask 5 early users for one concrete sentence plus permission to show their real photo and handle.",
        ],
      },
    ],
    faqs: [
      [
        "Should I ever use fake testimonials or stock-photo avatars on a new startup?",
        "Never. Visitors spot generic stock testimonials instantly, and a single fake quote destroys trust across your entire landing page.",
      ],
      [
        "What is the single highest-converting trust signal for a brand-new product?",
        "Letting the visitor experience a real output for free (or inspect a complete sample) before asking for a credit card, paired with a clear money-back guarantee.",
      ],
    ],
    relatedTeardowns: ["posthog", "resend", "stripe"],
    relatedUseCaseSlug: "indie-hackers",
  },
  {
    slug: "competitor-comparison-pages",
    title: "How to Write Competitor Comparison & 'Alternative To' Pages That Convert",
    metaTitle: "How to Write Competitor Comparison & Alternative Pages That Rank & Convert",
    metaDescription:
      "Buyers searching '[Competitor] alternatives' are ready to switch right now. Learn how to structure fair, high-converting comparison pages that win both Google SEO and signups.",
    keywords: [
      "competitor comparison page examples",
      "saas alternative to landing page",
      "vs landing page seo",
      "competitor teardown marketing",
      "how to write comparison pages",
    ],
    category: "SEO & Competitive",
    readTime: "6 min read",
    publishedAt: "2026-12-01",
    intro:
      "Someone Googling 'Jira alternative for small teams' or 'Calendly vs Cal.com' is at the very bottom of the buying funnel. They already have budget and urgency. Yet most startup comparison pages fail because they look like dishonest check-mark propaganda.",
    sections: [
      {
        id: "fairness-wins",
        heading: "1. Credibility comes from admitting where the competitor wins",
        paragraphs: [
          "The classic SaaS mistake is putting 12 green checkmarks in your column and 12 red X's in your competitor's column. Buyers immediately distrust it and close the tab.",
          "Instead, open with an honest 2-sentence verdict: 'Pick [Competitor] if you need X. Pick [Us] if you want Y.' Admitting where the incumbent shines makes every claim about your advantage 10x more believable.",
        ],
        example: {
          before: "Why We Crush Competitor X on Every Feature (10 green checks vs 10 red Xs)",
          after: "Pick Competitor X if you have a 500-seat enterprise IT team. Pick Us if you want zero-config setup in 5 minutes at half the price.",
        },
      },
      {
        id: "real-complaints",
        heading: "2. Anchor your sections around real user complaints",
        paragraphs: [
          "Don't guess why people switch away from incumbents—mine actual Reddit threads, Hacker News discussions, and G2 3-star reviews. Address the exact recurring pains (bloated pricing hikes, slow UI, forced annual contracts, missing native workflows) head-on with screenshots.",
        ],
        bullets: [
          "Include an objective side-by-side matrix comparing verified pricing, free tier, setup time, and target buyer.",
          "Quote real switching frustrations clearly without trash-talking individuals.",
          "Show exact migration steps ('Import your workspace in 3 clicks') so switching feels safe.",
          "End with a tailored CTA ('Switch from [Competitor] free in 5 minutes').",
        ],
      },
      {
        id: "seo-structure",
        heading: "3. Structure your /vs/ pages cleanly for Google SEO",
        paragraphs: [
          "Give each top direct rival its own dedicated URL (`/vs/competitor-name`), link them from your footer under 'Compare', include real pricing/feature differences updated regularly, and pair each page with an FAQ section answering switching questions.",
        ],
      },
    ],
    faqs: [
      [
        "Is it legal to mention competitors by name on comparison pages?",
        "In general, truthful, factual comparative advertising using verified public information is standard practice across SaaS (e.g., PostHog, Linear, Cal.com, Notion). Always keep pricing and feature claims accurate and verifiable.",
      ],
      [
        "How can I find what users actually dislike about my competitors?",
        "Founder Roast automatically crawls your live competitors' pages and mines real user complaints from Reddit, Hacker News, and G2 with source links in every full report.",
      ],
    ],
    relatedTeardowns: ["cal-com", "posthog", "linear"],
    relatedUseCaseSlug: "b2b-startups",
  },
  {
    slug: "startup-positioning-test",
    title: "The 5-Second Startup Positioning Test (Before vs. After Examples)",
    metaTitle: "The 5-Second Startup Positioning Test — Fix Vague Landing Page Copy",
    metaDescription:
      "Most landing page conversion issues are positioning issues in disguise. Run the 5-second positioning test with real before-and-after SaaS examples.",
    keywords: [
      "startup positioning test",
      "5 second test landing page",
      "saas positioning examples",
      "value proposition rewrite examples",
      "how to fix vague landing page copy",
    ],
    category: "Positioning",
    readTime: "5 min read",
    publishedAt: "2026-12-01",
    intro:
      "You cannot A/B test button colors to fix a positioning problem. When visitors leave your landing page in under 10 seconds, it's almost always because they couldn't map your product into a mental box they already understand—and couldn't tell why they should care right now.",
    sections: [
      {
        id: "four-questions",
        heading: "The 4 questions your page must answer in 5 seconds",
        paragraphs: [
          "Show your hero to a founder friend who has never seen your product. Take it away after 5 seconds and ask these four questions:",
        ],
        bullets: [
          "What is this thing? (Exact category anchor: CRM, clipboard manager, API gateway, landing page auditor.)",
          "Who is it specifically for? (Narrow buyer: Mac developers, B2B sales leads on HubSpot, indie SaaS founders.)",
          "What painful outcome does it deliver? (Concrete metric or relieved headache.)",
          "Why is it better than what they already use today? (Clear wedge over spreadsheets, manual work, or the incumbent.)",
        ],
      },
      {
        id: "swap-test",
        heading: "Run the 'Competitor Logo Swap' test",
        paragraphs: [
          "Cover your logo in the top-left corner and drop your biggest competitor's logo there instead. If your headline and subheadline STILL make total sense on their site, your positioning is generic.",
          "Great startup positioning makes a deliberate trade-off: narrowing your audience or naming a sharper workflow makes your page feel custom-built for the buyers most likely to pay today.",
        ],
        example: {
          before: "All-in-one meeting productivity for modern teams",
          after: "AI call notes built for B2B sales reps on HubSpot — auto-fills MEDDIC fields in 9 seconds",
        },
      },
      {
        id: "buried-differentiator",
        heading: "Promote your buried differentiator into the H1",
        paragraphs: [
          "The #1 blind spot we uncover across startup roasts is the 'buried differentiator': founders put a safe, vague slogan in the hero and hide the genuinely jaw-dropping capability in section five. Move your sharpest proof and sharpest wedge to the top of the page.",
        ],
      },
    ],
    faqs: [
      [
        "Won't narrowing my headline exclude potential customers?",
        "Counter-intuitively, narrowing increases total signups. A specific pitch converts 3–5x higher with your core buyers, and adjacent buyers still self-qualify when they see concrete proof.",
      ],
      [
        "How can I test my startup's positioning objectively right now?",
        "Run your URL through Founder Roast—we benchmark your headline and positioning live against your direct competitors and give you a concrete Before/After hero rewrite.",
      ],
    ],
    relatedTeardowns: ["notion", "resend", "loom"],
    relatedUseCaseSlug: "ai-startups",
  },
];

export function getGuide(slug: string): ConversionGuide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
