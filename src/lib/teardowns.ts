import type { ScoreKey } from "./types";

export interface StartupTeardown {
  slug: string;
  name: string;
  domain: string;
  category: string;
  overall: number;
  verdict: string;
  roast: string;
  publishedAt: string;
  scores: Record<ScoreKey, { score: number; hook: string; note: string }>;
  heroAnalysis: {
    whatWorks: string[];
    whatLeaks: string[];
  };
  blindSpots: {
    title: string;
    evidence: string;
    fix: string;
  }[];
  rewrite: {
    beforeHeadline: string;
    afterHeadline: string;
    afterSubheadline: string;
    afterCta: string;
  };
  takeaways: string[];
  relatedUseCaseSlug: string;
  relatedGuideSlug: string;
}

export const TEARDOWNS: StartupTeardown[] = [
  {
    slug: "linear",
    name: "Linear",
    domain: "linear.app",
    category: "Issue tracking & product ops",
    overall: 86,
    verdict: "World-class craft, quiet on switching cost",
    roast:
      "Everyone already believes Linear is faster than Jira — your homepage still makes an engineering VP hunt for how painful migrating 40,000 Jira tickets actually is.",
    publishedAt: "2026-11-28",
    scores: {
      design: {
        score: 95,
        hook: "Category-defining dark UI craft",
        note: "Keyboard-first visual hierarchy, razor-sharp contrast, and genuine product UI previews right above the fold set the bar for modern software design.",
      },
      trust: {
        score: 88,
        hook: "Elite engineering logos, light on enterprise security",
        note: "Strong customer brand recognition among high-velocity product teams, though SOC 2, SAML SSO, and audit-log readiness stay tucked below the initial pitch.",
      },
      positioning: {
        score: 84,
        hook: "Owns 'speed and craft' effortlessly",
        note: "Clear differentiation against bloated legacy trackers, yet mid-market VPs of Engineering still wonder when Linear outgrows startups into 500-seat orgs.",
      },
      revenue: {
        score: 77,
        hook: "Strong self-serve path, hidden migration reassurance",
        note: "Low-friction 'Start building' CTA converts small teams quickly, while larger Jira-bound orgs lack an immediate migration proof block next to the CTA.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Shows the actual Linear interface immediately — visitors recognize the product's speed aesthetic in under three seconds.",
        "Restrained copy with zero buzzword stuffing makes every feature claim feel earned.",
        "Clean visual rhythm guides the eye from planning cycles to roadmaps to insights without clutter.",
      ],
      whatLeaks: [
        "Migration anxiety from Jira or Shortcut is the #1 objection for 50+ engineer teams and isn't neutralized in the top two screens.",
        "Enterprise buyers evaluating compliance and permissions have to dig into secondary pages before booking a conversation.",
      ],
    },
    blindSpots: [
      {
        title: "Migration from Jira is treated like an afterthought",
        evidence: "The hero sells speed and craft, while Jira/GitHub import details sit deep below the fold away from the primary CTA.",
        fix: "Surface your one-click Jira & GitHub importer plus median migration time ('Import 10k Jira issues in 4 minutes') directly beneath the hero CTA.",
      },
      {
        title: "500-person engineering orgs still think Linear is 'just for startups'",
        evidence: "Customer logos skew toward fast-moving tech brands without pairing seat-scale stats or enterprise workflow callouts.",
        fix: "Pair enterprise logos with concrete team-scale proof ('Used by 400+ engineer orgs with SAML SSO & Jira Sync') right under the logo wall.",
      },
      {
        title: "No interactive 'see how fast it is' feel before creating a workspace",
        evidence: "Primary CTA jumps straight to account signup without letting a skeptical manager test keyboard triage live.",
        fix: "Add a 15-second interactive keyboard-triage sandbox beside the hero preview so buyers experience the speed before signing up.",
      },
    ],
    rewrite: {
      beforeHeadline: "Linear is a purpose-built tool for planning and building products",
      afterHeadline: "Issue tracking engineered for teams that ship every week",
      afterSubheadline: "Plan roadmaps, triage bugs in milliseconds, and migrate cleanly from Jira without slowing down your engineers.",
      afterCta: "Start free · Import from Jira",
    },
    takeaways: [
      "Lead with real product UI above the fold — visual craft builds instant trust before a single testimonial.",
      "If switching costs are your buyer's #1 fear, neutralize migration pain right next to the primary CTA.",
      "Restraint beats adjectives: specific workflow nouns ('cycles', 'triage', 'roadmaps') outperform 'AI-powered platform'.",
      "Pair brand logos with team-size context so larger buyers don't self-select out.",
    ],
    relatedUseCaseSlug: "developer-tools",
    relatedGuideSlug: "above-the-fold-hero-formula",
  },
  {
    slug: "posthog",
    name: "PostHog",
    domain: "posthog.com",
    category: "Developer product analytics",
    overall: 82,
    verdict: "Unbeatable developer voice, crowded first screen",
    roast:
      "Shipping 10 products in one OS is your superpower, but pitching analytics, replay, flags, surveys, and a warehouse in the same fold makes first-timers guess where to start.",
    publishedAt: "2026-11-28",
    scores: {
      design: {
        score: 76,
        hook: "Memorable brand voice, dense above-the-fold layout",
        note: "Playful hedgehog illustrations and anti-corporate copy make PostHog unforgettable, though dense navigation and multi-product tabs compete for attention.",
      },
      trust: {
        score: 89,
        hook: "Transparent pricing + open-source credibility",
        note: "Public pricing calculator, GitHub stars, honest competitor comparisons, and transparent docs earn rare developer trust.",
      },
      positioning: {
        score: 81,
        hook: "Unmistakable 'all-in-one for engineers' identity",
        note: "Clearly positioned as the developer-first alternative to stitching Amplitude, Hotjar, and LaunchDarkly together.",
      },
      revenue: {
        score: 84,
        hook: "Generous free tier + usage-based clarity",
        note: "Transparent free monthly quotas remove budget friction completely and drive bottom-up engineering adoption.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Voice sounds like real engineers talking to engineers — zero generic enterprise fluff.",
        "Generous free tier and transparent usage pricing eliminate 'book a demo' friction.",
        "Open-source heritage and honest comparison pages convert skeptical technical evaluators.",
      ],
      whatLeaks: [
        "Listing 8–10 products simultaneously above the fold forces first-time visitors to decide which wedge to try first.",
        "Non-technical product managers can feel overwhelmed by the breadth before seeing the simplest 5-minute install path.",
      ],
    },
    blindSpots: [
      {
        title: "Multi-product breadth blurs the fastest first wedge",
        evidence: "The hero asks visitors to absorb analytics, session replay, feature flags, A/B testing, surveys, and error tracking at once.",
        fix: "Highlight one obvious 3-minute starting path ('Start with Product Analytics + Session Replay free — turn on flags later') right above the product strip.",
      },
      {
        title: "Usage-billing fear isn't preempted near the signup CTA",
        evidence: "Developers love generous free limits, yet many worry a sudden traffic spike could trigger an unexpected bill.",
        fix: "Add a 6-word safety line under the hero button: 'Free up to 1M events · Hard billing caps included.'",
      },
      {
        title: "Competitor replacement math is buried on /pricing",
        evidence: "Replacing Amplitude + Hotjar + LaunchDarkly saves startups thousands per month, but that concrete stack-consolidation math isn't visible early.",
        fix: "Add a compact 'Replace 4 tools with 1 snippet' comparison row directly below the hero.",
      },
    ],
    rewrite: {
      beforeHeadline: "How developers build successful products",
      afterHeadline: "Product analytics, session replay, and feature flags in one snippet",
      afterSubheadline: "Replace Amplitude, Hotjar, and LaunchDarkly with one open-source platform. Free for your first 1M events every month.",
      afterCta: "Install free in 3 minutes",
    },
    takeaways: [
      "Radical transparency (real pricing, honest docs, real voice) builds stronger trust than polished corporate stock copy.",
      "If you ship a multi-product suite, still give first-timers one clear entry wedge.",
      "Usage-based pricing needs an explicit 'hard billing limit' reassurance to convert indie and startup teams.",
      "Turn competitor replacement math ('replace 4 tools with 1') into a concrete visual anchor.",
    ],
    relatedUseCaseSlug: "developer-tools",
    relatedGuideSlug: "saas-pricing-page-mistakes",
  },
  {
    slug: "cal-com",
    name: "Cal.com",
    domain: "cal.com",
    category: "Open-source scheduling",
    overall: 79,
    verdict: "Open-source edge muted behind Calendly framing",
    roast:
      "You beat Calendly on self-hosting, white-labeling, and API embeds — yet the hero opens like a general calendar link app instead of owning infrastructure for product teams.",
    publishedAt: "2026-11-28",
    scores: {
      design: {
        score: 84,
        hook: "Crisp layout with interactive booking preview",
        note: "Clean typography, high contrast, and an embedded interactive scheduling widget prove the UI quality immediately.",
      },
      trust: {
        score: 82,
        hook: "Open-source momentum + strong team logos",
        note: "Visible GitHub community, HIPAA/SOC 2 readiness, and recognizable customer logos establish serious credibility.",
      },
      positioning: {
        score: 74,
        hook: "Straddles solo links and developer infrastructure",
        note: "Splitting messaging between solo calendar links and white-label scheduling infrastructure softens the sharpest wedge against Calendly.",
      },
      revenue: {
        score: 78,
        hook: "Clear free tier, platform tier could pop more",
        note: "Easy individual signup works well, while higher-ACV platform/API buyers need a clearer direct path from the hero.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Interactive calendar widget in the hero demonstrates the exact end-user booking experience immediately.",
        "Clean visual restraint makes scheduling feel modern rather than clunky.",
        "Strong open-source credibility differentiates Cal.com from closed incumbents.",
      ],
      whatLeaks: [
        "Positioning opens broadly ('scheduling for everyone') instead of immediately separating individual scheduling from embeddable platform APIs.",
        "Teams switching from Calendly don't immediately see a 1-line contrast on what's unlocked free or self-hosted.",
      ],
    },
    blindSpots: [
      {
        title: "Your biggest moat (embeddable scheduling) shares equal weight with solo links",
        evidence: "Developers searching for white-label booking APIs land on the same generic solo-calendar pitch as freelancers.",
        fix: "Split the hero CTA cleanly into 'Get your free link' and 'Embed via API' so high-ACV platform teams route themselves immediately.",
      },
      {
        title: "Calendly switching friction isn't answered above the fold",
        evidence: "Most visitors already have a Calendly link in their email signature and hesitate to rebuild routing rules from scratch.",
        fix: "Call out 2-minute calendar sync + team round-robin parity right beneath the hero widget.",
      },
      {
        title: "HIPAA & self-hosting compliance buyers hunt for proof",
        evidence: "Healthcare and fintech teams pick Cal.com specifically for data residency, yet compliance cues appear far down the page.",
        fix: "Add a crisp 'Open-source · Self-hostable · SOC 2 & HIPAA ready' proof bar directly under the hero CTA.",
      },
    ],
    rewrite: {
      beforeHeadline: "The better way to schedule your meetings",
      afterHeadline: "Open-source scheduling for teams and products",
      afterSubheadline: "Share booking links in 30 seconds or embed white-label scheduling directly into your app — self-hosted or cloud.",
      afterCta: "Start free · No credit card",
    },
    takeaways: [
      "When you serve both self-serve individuals and high-ACV developers, give each buyer a clear fork in the hero.",
      "An interactive widget showing the product working beats static hero art every time.",
      "If you challenge a category-defining incumbent (like Calendly), lead with the exact wedge they refuse to offer.",
      "Put compliance badges (SOC 2, HIPAA, self-hosting) above the fold when regulated industries are a core buyer.",
    ],
    relatedUseCaseSlug: "saas-landing-pages",
    relatedGuideSlug: "competitor-comparison-pages",
  },
  {
    slug: "resend",
    name: "Resend",
    domain: "resend.com",
    category: "Email API for developers",
    overall: 85,
    verdict: "Razor-sharp DX pitch, light on deliverability proof",
    roast:
      "'Email for developers' nails the 5-second test against SendGrid, but teams migrating production auth emails want inbox-placement numbers, not just sleek dark-mode code blocks.",
    publishedAt: "2026-11-28",
    scores: {
      design: {
        score: 93,
        hook: "Best-in-class developer visual polish",
        note: "Minimalist dark-mode aesthetics, interactive code tabs, and effortless scannability immediately signal modern DX craftsmanship.",
      },
      trust: {
        score: 78,
        hook: "Great startup logos, wants harder uptime proof",
        note: "Loved by Next.js and indie teams, though CTOs moving mission-critical OTPs and invoices want concrete SLA and inbox-placement metrics upfront.",
      },
      positioning: {
        score: 90,
        hook: "Nails the 5-second positioning test",
        note: "'Email for developers' plus React Email immediately separates Resend from cluttered legacy marketing suites.",
      },
      revenue: {
        score: 79,
        hook: "Frictionless developer signup & clear free tier",
        note: "Quick API-key onboarding converts devs fast; high-volume senders need clearer dedicated-IP and migration callouts.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Three-word headline passes the 5-second test with zero ambiguity.",
        "Copy-pasteable multi-language SDK snippets show real integration simplicity immediately.",
        "React Email synergy creates a memorable, differentiated product story.",
      ],
      whatLeaks: [
        "Senior backend engineers evaluating SendGrid/Postmark replacements care first about deliverability rates and p95 latency, which sit below the visual showcase.",
        "Zero-downtime migration reassurance from SendGrid/SES isn't surfaced next to the signup CTA.",
      ],
    },
    blindSpots: [
      {
        title: "Deliverability benchmarks sit below the aesthetic flex",
        evidence: "The top two screens emphasize sleek dark UI and SDK syntax while inbox-placement and latency proofs appear much later.",
        fix: "Pair the hero code block with 3 live operational numbers (inbox placement rate, p95 send latency, and 99.99% uptime SLA).",
      },
      {
        title: "Legacy migration path (SendGrid / Postmark / SES) isn't highlighted early",
        evidence: "Teams sending 500k+ transactional emails fear breaking password resets during a switch.",
        fix: "Add a visible 'Drop-in SMTP & SDK migration from SendGrid in 10 minutes' link alongside 'Get Started'.",
      },
      {
        title: "Broadcasts vs transactional pricing clarity for hybrid teams",
        evidence: "Visitors arriving for transactional emails may not realize audience broadcasts follow separate tier limits.",
        fix: "Summarize both free limits in one concise line on the homepage ('3,000 free transactional emails/mo · Transparent volume pricing').",
      },
    ],
    rewrite: {
      beforeHeadline: "Email for developers",
      afterHeadline: "Transactional email built for developers — 99.9% inbox delivery",
      afterSubheadline: "Send password resets, receipts, and React Email templates in 5 lines of code. Migrate from SendGrid without losing deliverability.",
      afterCta: "Get free API key",
    },
    takeaways: [
      "A 3–6 word headline that names the product + buyer ('Email for developers') beats clever metaphors every time.",
      "Aesthetics earn attention, but operational metrics (uptime, latency, deliverability) close skeptical technical buyers.",
      "Show working code above the fold for API products so engineers can judge DX in 10 seconds.",
      "Always pair a self-serve CTA with a concrete migration promise when unseating entrenched infrastructure.",
    ],
    relatedUseCaseSlug: "developer-tools",
    relatedGuideSlug: "startup-positioning-test",
  },
  {
    slug: "loom",
    name: "Loom",
    domain: "loom.com",
    category: "Async video messaging",
    overall: 71,
    verdict: "Category-defining verb wrapped in enterprise buzzwords",
    roast:
      "Your hero says 'One video is worth a thousand words' while Tella and Screen Studio steal creators with crisp 4K product demos — show the instant 1-click link loop instead of AI fluff.",
    publishedAt: "2026-11-28",
    scores: {
      design: {
        score: 78,
        hook: "Polished visuals, softer product urgency",
        note: "Friendly purple brand system and clean cards look trustworthy, though the hero feels more like a broad enterprise suite than an instant utility.",
      },
      trust: {
        score: 84,
        hook: "Massive adoption & Atlassian backing",
        note: "Huge user numbers and recognizable Fortune 500 logos eliminate legitimacy doubt immediately.",
      },
      positioning: {
        score: 63,
        hook: "Generic headline hides the instant-link magic",
        note: "Broad AI-productivity claims dilute what actually made Loom viral: record your screen, stop, paste a link in Slack two seconds later.",
      },
      revenue: {
        score: 65,
        hook: "Free-tier limits surprise users mid-workflow",
        note: "The 5-minute / 25-video free cap isn't framed upfront near the CTA, creating friction when individual users hit the wall.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Enormous social proof and universal brand recognition lower trust friction to near zero.",
        "Video thumbnail examples show the signature circular webcam bubble immediately.",
        "Low-friction 'Get Loom for free' CTA encourages quick installs.",
      ],
      whatLeaks: [
        "Vague hero tagline ('One video is worth a thousand words') wastes prime viewport on a cliché instead of the instant async link workflow.",
        "Pivoting hero copy toward generic 'AI video messaging' blurs differentiation against crisp demo tools like Screen Studio and Tella.",
      ],
    },
    blindSpots: [
      {
        title: "AI meeting add-ons dilute the instant screen-record promise",
        evidence: "The hero leads with generic AI communication claims rather than showing how fast a 60-second recording replaces a 30-minute meeting.",
        fix: "Anchor the hero around recording and pasting a shareable link in 15 seconds, with AI summaries framed as an automatic bonus.",
      },
      {
        title: "Free-tier limits aren't set clearly upfront",
        evidence: "Users install expecting unlimited quick clips and get frustrated when hitting the 5-minute or 25-video cap unexpectedly.",
        fix: "State the free allowance clearly alongside the CTA and show exactly what unlocks when upgrading to unlimited HD recordings.",
      },
      {
        title: "Creator & product-demo buyers are leaking to sharper rivals",
        evidence: "Founders making launch demos increasingly choose Screen Studio or Tella because Loom's homepage emphasizes internal corporate meetings.",
        fix: "Showcase a dedicated 'Customer & product demos' visual strip highlighting crisp trimming, captions, and CTA overlays.",
      },
    ],
    rewrite: {
      beforeHeadline: "One video is worth a thousand words",
      afterHeadline: "Record your screen, copy the link, skip the meeting",
      afterSubheadline: "Capture crisp screen + camera videos in one click with instant links, auto-transcripts, and viewer comments for distributed teams.",
      afterCta: "Record your first video free",
    },
    takeaways: [
      "Never replace a sharp, concrete workflow promise with a cliché proverb or generic 'AI-powered' tagline.",
      "Even famous brands lose conversion when their hero stops showing the core 15-second magic loop.",
      "Setting free-plan limits transparently upfront builds more long-term trust than surprising users later.",
      "Watch specialized upstarts: when you go broad enterprise, narrow rivals steal your most vocal power users.",
    ],
    relatedUseCaseSlug: "b2b-startups",
    relatedGuideSlug: "above-the-fold-hero-formula",
  },
  {
    slug: "stripe",
    name: "Stripe",
    domain: "stripe.com",
    category: "Online payments & financial infrastructure",
    overall: 91,
    verdict: "Gold-standard visual authority, sprawling product surface",
    roast:
      "Stripe's interactive hero is still the finest piece of B2B web craft on the internet — yet a solo SaaS founder just trying to charge $29/mo now has to wade past 15 enterprise modules.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 96,
        hook: "Iconic typography, live interactive UI",
        note: "Animated gradient mesh, crisp live Checkout preview, and surgical spacing set the gold standard for technical B2B landing pages.",
      },
      trust: {
        score: 95,
        hook: "Unmatched scale proof and uptime stats",
        note: "Concrete processing volume, 99.999% API uptime, and tier-1 global logos remove every shred of buyer risk.",
      },
      positioning: {
        score: 88,
        hook: "Owns 'financial infrastructure for the internet'",
        note: "Authoritative category ownership, though early-stage founders sometimes miss how fast Stripe Checkout gets them live compared to MoRs like Paddle.",
      },
      revenue: {
        score: 86,
        hook: "Transparent 2.9% + 30¢ anchor, complex add-on math",
        note: "Core card-processing pricing is famous, while add-on fees for Billing, Tax, and Invoicing require closer calculation.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Live interactive Checkout + Dashboard graphic makes abstract financial APIs feel tangible in 2 seconds.",
        "Hard operational metrics (99.999% uptime, 135+ currencies) back up bold positioning claims with facts.",
        "Dual CTAs ('Start now' + 'Contact sales') cleanly serve both indie devs and Fortune 500 CFOs.",
      ],
      whatLeaks: [
        "Global tax/VAT handling vs Merchant-of-Record rivals (Paddle, Lemon Squeezy) is a frequent SaaS founder objection not addressed directly in the main flow.",
        "With 15+ modular products, first-time startups can struggle to know which 2 modules they actually need on day one.",
      ],
    },
    blindSpots: [
      {
        title: "Indie SaaS founders hesitate over global VAT/sales-tax complexity",
        evidence: "Founders compare Stripe + Stripe Tax against Merchant-of-Record platforms that handle global tax compliance out of the box.",
        fix: "Add a concise 'Sell globally in 10 minutes — automated tax & invoicing built in' callout for SaaS founders.",
      },
      {
        title: "Stacked modular fees create surprise on the first billing invoice",
        evidence: "Buyers anchor on 2.9% + 30¢ and only later discover separate percentage fees for Stripe Billing, Tax, and international cards.",
        fix: "Include an interactive 'All-in SaaS checkout cost' estimator directly on the pricing overview.",
      },
      {
        title: "Startup quickstart path sits beside massive enterprise suites",
        evidence: "An early-stage founder launching tomorrow scrolls through Treasury, Issuing, and Capital before finding no-code Payment Links.",
        fix: "Surface a 1-click 'Launching a SaaS? Start with Checkout + Billing' preset card near the top.",
      },
    ],
    rewrite: {
      beforeHeadline: "Financial infrastructure to grow your revenue",
      afterHeadline: "Accept payments, subscriptions, and global taxes in one API",
      afterSubheadline: "Go live in minutes with Stripe Checkout or build custom multi-currency billing at scale — backed by 99.999% API uptime.",
      afterCta: "Start accepting payments",
    },
    takeaways: [
      "Dual CTAs ('Start now' + 'Contact sales') work brilliantly when you genuinely serve both self-serve and enterprise.",
      "Back every bold positioning claim with hard operational numbers (uptime, currencies, countries).",
      "Visualizing your core workflow in the hero (like Stripe's live Checkout card) beats abstract illustrations every time.",
      "When your product catalog grows, curate starter bundles so small buyers don't drown in enterprise modules.",
    ],
    relatedUseCaseSlug: "b2b-startups",
    relatedGuideSlug: "social-proof-without-big-logos",
  },
  {
    slug: "vercel",
    name: "Vercel",
    domain: "vercel.com",
    category: "Frontend & AI cloud platform",
    overall: 84,
    verdict: "Effortless developer aura, quiet on runaway-bill anxiety",
    roast:
      "Every frontend dev already loves `git push` deploys — the reason CTOs hesitate on your homepage is viral stories about surprise bandwidth bills, and your page never addresses cost caps.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 94,
        hook: "Razor-sharp geometric grid & interactive polish",
        note: "Stark black-and-white precision, clean monospace details, and tactile interactive previews scream engineering excellence.",
      },
      trust: {
        score: 87,
        hook: "Next.js creator authority + elite logos",
        note: "Creator credibility and enterprise logos (OpenAI, Washington Post, Loom) build massive technical authority.",
      },
      positioning: {
        score: 82,
        hook: "Strong 'AI Cloud' evolution, slightly broad",
        note: "Expanding from frontend hosting into the AI Cloud widens TAM while slightly stretching the crisp 'zero-config Next.js deploy' core.",
      },
      revenue: {
        score: 74,
        hook: "Great Hobby free tier, unaddressed spend-cap fears",
        note: "Free Hobby deploys drive huge bottom-up volume, yet Spend Management and DDoS firewall protection deserve prominent reassurance.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Visual restraint and monochrome precision instantly resonate with frontend and full-stack engineers.",
        "Interactive deploy/preview visuals make the developer workflow self-evident without paragraphs of explanation.",
        "Dual 'Start Deploying' + 'Get a Demo' buttons convert both hobbyists and enterprise platform leads.",
      ],
      whatLeaks: [
        "Predictable spend / bandwidth-cap anxiety is the #1 objection on Hacker News and Reddit, yet Spend Management isn't highlighted upfront.",
        "Evaluating Vercel vs Cloudflare Pages or self-hosted Docker isn't addressed cleanly for cost-sensitive teams.",
      ],
    },
    blindSpots: [
      {
        title: "Runaway-bill anxiety goes unanswered above the fold",
        evidence: "Developers love Vercel's DX but hesitate to put viral apps on Pro without knowing hard spend caps and Firewall protections exist.",
        fix: "Highlight 'Built-in DDoS Firewall + Hard Spend Management caps' prominently on both the homepage and /pricing.",
      },
      {
        title: "Lock-in concern vs self-hosted Next.js isn't framed positively",
        evidence: "Engineering leads ask whether Vercel features tie them permanently to one cloud provider.",
        fix: "Call out open standards, portable Next.js architecture, and why Vercel's managed Edge + Fluid Compute saves DevOps headcount.",
      },
      {
        title: "Pricing jump from Free Hobby to per-seat Pro needs clearer team value",
        evidence: "Small 3-person startups balk at per-seat charges before seeing preview comments, RBAC, and faster builds itemized clearly.",
        fix: "Frame Pro explicitly around shipping speed per engineer ('Save 6+ DevOps hours/week per seat').",
      },
    ],
    rewrite: {
      beforeHeadline: "Build and deploy on the AI Cloud",
      afterHeadline: "Ship Next.js and AI apps in seconds — with zero DevOps",
      afterSubheadline: "Git push to global preview URLs, Fluid Compute, and built-in DDoS + spend-cap protection so your team never wakes up to a surprise bill.",
      afterCta: "Deploy free from GitHub",
    },
    takeaways: [
      "Mine Reddit and Hacker News for your #1 buyer objection — and answer it directly on your landing page.",
      "High-contrast typography and crisp grid structure signal engineering quality before anyone reads body copy.",
      "When expanding positioning ('AI Cloud'), anchor it to a concrete developer action ('Deploy from GitHub').",
      "Frame per-seat SaaS pricing against engineering time saved, not raw server cost.",
    ],
    relatedUseCaseSlug: "ai-startups",
    relatedGuideSlug: "landing-page-roast-checklist",
  },
  {
    slug: "notion",
    name: "Notion",
    domain: "notion.com",
    category: "Connected workspace & docs",
    overall: 78,
    verdict: "Beloved Swiss-army knife, hard to explain in 5 seconds",
    roast:
      "Trying to be docs, wikis, projects, calendar, mail, and AI agents in one hero leaves new team buyers unsure which exact tool they're actually replacing first.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 87,
        hook: "Warm illustrations, clean modular cards",
        note: "Iconic black-ink illustrations and crisp white canvas feel approachable, though dense feature tabs compete for scroll attention.",
      },
      trust: {
        score: 91,
        hook: "Massive community & enterprise adoption",
        note: "Global customer logos, millions of templates, and ubiquitous word-of-mouth create enormous buyer confidence.",
      },
      positioning: {
        score: 68,
        hook: "'Workspace for everything' blurs the entry point",
        note: "Horizontal flexibility is Notion's strength, yet pitching 6 overlapping tools at once weakens urgency for a specific team pain.",
      },
      revenue: {
        score: 74,
        hook: "Easy free start, AI add-on pricing adds friction",
        note: "Generous personal tier drives viral adoption, while team buyers sometimes hesitate over per-seat + AI add-on tier math.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Warm, human visual identity stands out sharply against sterile enterprise B2B SaaS.",
        "Concrete 'replaces Confluence, Trello, Google Docs' framing helps CFOs justify consolidation.",
        "Instant free-start CTA removes friction for individual champions.",
      ],
      whatLeaks: [
        "New buyers often think 'Notion takes hours to configure from a blank page' — instant team templates aren't emphasized early enough.",
        "Pitching Docs + Projects + Calendar + Mail + AI simultaneously weakens the 5-second clarity test.",
      ],
    },
    blindSpots: [
      {
        title: "Blank-page setup fatigue isn't neutralized in the hero",
        evidence: "Buyers worry their team will spend a weekend building databases instead of shipping work.",
        fix: "Lead with 'Start from a ready-made Wiki, Roadmap, or CRM in 60 seconds — no setup required.'",
      },
      {
        title: "Search & permission hygiene at 100+ seats goes unaddressed",
        evidence: "Growing startups often cite messy nested pages when moving off Notion to Linear or Confluence.",
        fix: "Highlight verified wiki pages, automatic expiration reminders, and granular teamspaces right in the team pitch.",
      },
      {
        title: "AI add-on clarity on pricing tiers",
        evidence: "Buyers expect core AI search to be bundled and get surprised when comparing Plus vs Business + AI costs.",
        fix: "Show a clean 1-line total per-seat cost including AI on the pricing toggle.",
      },
    ],
    rewrite: {
      beforeHeadline: "The AI workspace that works for you",
      afterHeadline: "One clean workspace for your team's docs, wikis, and projects",
      afterSubheadline: "Replace scattered Google Docs, Confluence pages, and Trello boards with ready-made templates and instant AI search across your company.",
      afterCta: "Start your team workspace free",
    },
    takeaways: [
      "Horizontal 'all-in-one' products must name the 2–3 exact legacy tools they replace so buyers anchor value immediately.",
      "If your product is flexible, overcome 'blank-page anxiety' by promising a 60-second working template.",
      "Warm, distinctive illustration systems build memorable brand recall in crowded B2B categories.",
      "Never hide AI add-on pricing — show the true all-in per-seat price clearly.",
    ],
    relatedUseCaseSlug: "saas-landing-pages",
    relatedGuideSlug: "startup-positioning-test",
  },
];

export function getTeardown(slug: string): StartupTeardown | undefined {
  return TEARDOWNS.find((t) => t.slug === slug);
}
