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
  {
    slug: "figma",
    name: "Figma",
    domain: "figma.com",
    category: "Collaborative UI design & prototyping",
    overall: 85,
    verdict: "Unmatched product authority, multi-product sprawl above the fold",
    roast:
      "Every designer already lives in Figma — your homepage now tries to sell Design, FigJam, Slides, Dev Mode, and Sites at once, leaving non-designer PMs unsure which plan actually costs them seats.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 94,
        hook: "Expressive, unmistakable design-tool craft",
        note: "Playful multiplayer cursors, bold typography, and interactive canvas glimpses instantly signal visual leadership.",
      },
      trust: {
        score: 92,
        hook: "Default industry standard with elite brand logos",
        note: "Universal product-team adoption gives Figma instant credibility with both individual designers and enterprise design ops.",
      },
      positioning: {
        score: 80,
        hook: "Strong core identity, diluted by suite sprawl",
        note: "Expanding from UI design into Slides, Sites, and Dev Mode blurs the 5-second answer for smaller startups evaluating a single job.",
      },
      revenue: {
        score: 74,
        hook: "Easy free start, seat-billing anxiety for teams",
        note: "Designers sign up in seconds, yet engineering leads frequently pause over surprise Dev Mode and full-seat billing upgrades.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Multiplayer cursors and live canvas previews show collaboration instead of describing it with empty adjectives.",
        "Bold editorial color blocks make Figma instantly recognizable compared to sterile monochrome SaaS pages.",
        "Zero-friction 'Get started for free' button lets individuals open a browser canvas in seconds.",
      ],
      whatLeaks: [
        "Seat-type billing (Full, Dev, Collab seats) is the #1 frustration among scaling startups and rarely gets demystified early.",
        "Pitching five overlapping products in the opening scroll dilutes focus for first-time founders who just need UI wireframes.",
      ],
    },
    blindSpots: [
      {
        title: "Seat-upgrade bill shock goes unaddressed near team CTAs",
        evidence: "Admin approvals and Dev Mode seat pricing dominate customer complaints on Reddit and HN, yet the homepage glosses over team seat controls.",
        fix: "Add a 1-line billing reassurance ('Admins approve every paid seat upgrade before you're billed') near team signup CTAs.",
      },
      {
        title: "Multi-product navigation overwhelms first-time evaluators",
        evidence: "Visitors comparing Figma against Framer or Canva see five sub-products before grasping the core design-to-code loop.",
        fix: "Offer a 3-tab role switcher right below the hero ('Designers', 'Developers', 'Product Teams') so each buyer sees only their workflow.",
      },
      {
        title: "Design-to-production handoff still sounds heavier than AI builders",
        evidence: "Founders using Cursor or v0 wonder why they need a separate design tool before shipping code.",
        fix: "Show a 10-second interactive clip of a Figma frame turning cleanly into production React/Tailwind tokens via Dev Mode + MCP.",
      },
    ],
    rewrite: {
      beforeHeadline: "Think bigger. Build faster.",
      afterHeadline: "Design, prototype, and hand off production UI—together in one browser tab",
      afterSubheadline: "The multiplayer design canvas where designers, PMs, and engineers turn rough ideas into clean specs and ready-to-code tokens.",
      afterCta: "Start designing free",
    },
    takeaways: [
      "Even iconic category winners lose clarity when they replace a concrete workflow headline with an abstract 4-word slogan.",
      "If seat-based billing is a known buyer complaint in your market, proactively guarantee admin approval controls on your page.",
      "Multi-product suites convert far better with role-based tabs than by dumping every sub-product into one vertical scroll.",
      "Multiplayer motion and real canvas artifacts beat static marketing illustrations every time.",
    ],
    relatedUseCaseSlug: "saas-landing-pages",
    relatedGuideSlug: "saas-pricing-page-mistakes",
  },
  {
    slug: "supabase",
    name: "Supabase",
    domain: "supabase.com",
    category: "Open-source Postgres backend platform",
    overall: 89,
    verdict: "Textbooks should study this developer-first wedge",
    roast:
      "'Build in a weekend, Scale to millions' hits the exact indie-to-enterprise nerve — just stop making CTOs hunt for real production egress, compute add-on math, and self-hosting tradeoffs.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 91,
        hook: "Razor-sharp dark mode built natively for engineers",
        note: "Clean emerald accents, crisp SQL/SDK snippets, and zero stock photography establish instant technical taste.",
      },
      trust: {
        score: 92,
        hook: "Open-source GitHub credibility + real Postgres foundation",
        note: "Visible GitHub stars, SOC 2/HIPAA callouts, and 'it's just Postgres' positioning eliminate vendor-lock-in fear immediately.",
      },
      positioning: {
        score: 90,
        hook: "Owns 'open-source Firebase alternative on Postgres' cleanly",
        note: "Developers immediately understand the architecture, stack primitives (Auth, Storage, Edge Functions, Vector), and migration story.",
      },
      revenue: {
        score: 83,
        hook: "Frictionless free project start, variable usage math",
        note: "Free tier converts builders fast, though scaling teams still ask what a 100k-MAU production workload actually costs monthly.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Hero headline ('Build in a weekend. Scale to millions.') nails both indie speed and CTO durability in seven words.",
        "Names the exact primitives (Postgres database, Auth, Edge Functions, Realtime, Storage, Vector) instead of hiding behind vague cloud buzzwords.",
        "Open-source ethos and real code examples directly build technical trust before a developer ever clicks Pricing.",
      ],
      whatLeaks: [
        "Developers burned by surprise serverless/egress bills want a real-world monthly cost estimator ('What does 50k users cost?') earlier in the flow.",
        "Free-tier project pausing after 7 days of inactivity catches hobbyists off guard when returning to demos.",
      ],
    },
    blindSpots: [
      {
        title: "Real-world production bill examples are tucked away on /pricing",
        evidence: "Engineers compare Supabase Pro ($25/mo base) against RDS or Neon and worry about compute/egress add-ons scaling unexpectedly.",
        fix: "Add 3 concrete monthly cost cards ('Side project: $0', 'Seed SaaS (25k MAU): ~$45/mo', 'Growth app: ~$180/mo') with hard spend-cap reassurance.",
      },
      {
        title: "Migration speed from Firebase or existing Postgres isn't showcased in hero proof",
        evidence: "Existing apps hesitate to move auth + tables even when they love Supabase's DX.",
        fix: "Link a 3-step Firebase/Postgres migration checklist right beside the 'Start your project' CTA.",
      },
      {
        title: "Cold-start / free-tier pausing expectations could be framed proactively",
        evidence: "New users often discover project pausing only after sharing a portfolio link.",
        fix: "Clarify free-tier limits cleanly next to the Pro upgrade pitch so zero developers feel surprised.",
      },
    ],
    rewrite: {
      beforeHeadline: "Build in a weekend. Scale to millions.",
      afterHeadline: "Ship your Postgres backend in a weekend. Scale to millions without lock-in.",
      afterSubheadline: "Open-source Postgres database, Authentication, Storage, Edge Functions, and pgvector — ready in 60 seconds with predictable spend caps.",
      afterCta: "Start your free Postgres project",
    },
    takeaways: [
      "Naming the exact technical primitives (Postgres, Auth, Storage) beats abstract 'backend cloud' copy for developer audiences.",
      "Open-source proof + 'no vendor lock-in' neutralizes an engineer's biggest fear before they even read pricing.",
      "Pair generous free tiers with transparent production cost examples and spend caps to convert cautious CTOs.",
      "Short, rhythmic dual-promise headlines ('Build fast. Scale safely.') stick in memory and spread via word of mouth.",
    ],
    relatedUseCaseSlug: "developer-tools",
    relatedGuideSlug: "above-the-fold-hero-formula",
  },
  {
    slug: "cursor",
    name: "Cursor",
    domain: "cursor.com",
    category: "AI-native code editor",
    overall: 84,
    verdict: "Instant product magic, light on enterprise security & usage clarity",
    roast:
      "Showing Tab autocomplete and multi-file edits right in the hero is pure conversion gold — yet engineering managers still have to dig to verify privacy mode, SOC 2, and how fast fast-requests actually burn.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 89,
        hook: "Ultra-clean visual proof of the editor in action",
        note: "Immediately puts real code diffs and Tab completion front and center so developers feel the speed upgrade in seconds.",
      },
      trust: {
        score: 85,
        hook: "Massive developer word-of-mouth + elite engineer testimonials",
        note: "Recognizable engineering quotes carry huge weight, though zero-data-retention and SOC 2 enterprise assurances sit too far down.",
      },
      positioning: {
        score: 88,
        hook: "Owns 'AI code editor built on VS Code' cleanly",
        note: "One-click import of VS Code extensions and keybindings eliminates the single biggest switching objection right away.",
      },
      revenue: {
        score: 74,
        hook: "Instant free download, opaque usage-credit math",
        note: "Zero-friction download converts individual devs instantly, while token/request limits and overage expectations spark recurring pricing confusion.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Live editor demonstrations prove multi-line Tab prediction and codebase-wide edits in under five seconds.",
        "Highlighting one-click VS Code extension & keybinding import destroys switching-cost friction.",
        "Real developer quotes from respected engineers feel authentic rather than corporate.",
      ],
      whatLeaks: [
        "InfoSec and VP Engineering buyers need 'Privacy Mode = zero code stored or trained on' visibly anchored above the fold.",
        "Pro vs. Business usage limits and model-cost multipliers remain confusing until a user hits a mid-month throttle.",
      ],
    },
    blindSpots: [
      {
        title: "Privacy Mode & zero-training proof sits below initial decision points",
        evidence: "Engineers at companies with strict IP rules hesitate to open proprietary repos until they confirm zero code retention.",
        fix: "Place a crisp 'SOC 2 Certified · Privacy Mode guarantees zero code storage or model training' badge directly under the Download button.",
      },
      {
        title: "Fast-request / usage-based pricing math creates mid-month friction",
        evidence: "Developers frequently ask online how many real coding hours $20/mo buys across frontier models.",
        fix: "Translate pricing limits into plain English ('Covers ~X full-time coding sessions/month with optional hard spend cap').",
      },
      {
        title: "Cursor vs. GitHub Copilot / Claude Code differentiation isn't framed head-on",
        evidence: "Team leads justifying $40/seat Business licenses have to assemble the ROI case manually for finance.",
        fix: "Add a 4-row 'Why teams switch from Copilot' summary showing multi-file Tab speed and full-repo context.",
      },
    ],
    rewrite: {
      beforeHeadline: "The AI Code Editor",
      afterHeadline: "Ship twice as fast in the AI code editor built on VS Code",
      afterSubheadline: "Import your extensions and keybindings in one click. Multi-file edits, instant Tab prediction, and SOC 2 Privacy Mode with zero code retention.",
      afterCta: "Download free for macOS / Windows",
    },
    takeaways: [
      "If your product replaces a daily habit (like an IDE), leading with '1-click import of your existing setup' doubles trial starts.",
      "Always show the exact UI magic in the hero — a 5-second visual diff beats three paragraphs explaining AI architecture.",
      "For AI dev tools touching proprietary code, put zero-training & SOC 2 proof right next to the primary download CTA.",
      "Explain usage limits in real human workflows instead of opaque credit/token math.",
    ],
    relatedUseCaseSlug: "ai-startups",
    relatedGuideSlug: "competitor-comparison-pages",
  },
  {
    slug: "raycast",
    name: "Raycast",
    domain: "raycast.com",
    category: "Developer & productivity launcher",
    overall: 87,
    verdict: "Obsessive visual polish, slightly abstract for non-power-users",
    roast:
      "Raycast looks like a product designed by Apple engineers who actually use keyboards — just remember that visitors who have never used Alfred still need five seconds to grasp what 'launcher' replaces.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 94,
        hook: "Best-in-class dark aesthetic and crisp command-bar UI",
        note: "Command palette visuals, tactile micro-details, and high-contrast typography radiate obsessive craft from pixel one.",
      },
      trust: {
        score: 86,
        hook: "Beloved cult community + thriving extension store",
        note: "Thousands of community extensions and outspoken developer fans prove staying power far beyond a solo utility app.",
      },
      positioning: {
        score: 84,
        hook: "Crystal clear to macOS power users, opaque to casual buyers",
        note: "Replacing Spotlight + clipboard history + snippets + window management is huge value, yet 'Your shortcut to everything' stays slightly abstract.",
      },
      revenue: {
        score: 84,
        hook: "Generous free core app + clear Pro/AI upgrade path",
        note: "Free core download drives effortless organic virality, while Pro bundles multi-model AI + cloud sync at a clear monthly tier.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Shows the actual keyboard command bar immediately with recognizable icons (Linear, GitHub, Jira, Clipboard).",
        "Free forever core utility removes all signup friction and turns users into evangelists.",
        "Extension Store breadth acts as undeniable ecosystem social proof.",
      ],
      whatLeaks: [
        "'Your shortcut to everything' sounds poetic, but first-time visitors who only know macOS Spotlight don't immediately see the 5 paid tools Raycast replaces.",
        "Cross-platform status (Windows / iOS availability) is a frequent question that deserves instant visibility near the download CTA.",
      ],
    },
    blindSpots: [
      {
        title: "Headline leans poetic instead of naming what Raycast replaces",
        evidence: "New visitors don't immediately realize Raycast replaces Spotlight, Magnet, Paste, TextExpander, and scattered AI tabs in one hotkey.",
        fix: "Add a crisp replacement line under the hero H1: 'Replaces Spotlight, clipboard managers, window snappers, and scattered AI tabs.'",
      },
      {
        title: "Pro AI value vs. standalone ChatGPT Plus ($20/mo) isn't spotlighted",
        evidence: "Users don't immediately realize Raycast Pro unlocks multiple frontier AI models via one global hotkey for less than one standalone chat subscription.",
        fix: "Put a simple ROI callout on the Pro card comparing 'All top AI models from any window' against $20/mo single-model tabs.",
      },
      {
        title: "Team collaboration use cases feel bolted onto an individual tool",
        evidence: "Engineering managers struggle to pitch Raycast for Teams unless shared quicklinks, snippets, and onboarding commands are demonstrated concretely.",
        fix: "Showcase 3 tangible team workflows (shared runbook links, incident commands, standardized PR snippets).",
      },
    ],
    rewrite: {
      beforeHeadline: "Your shortcut to everything.",
      afterHeadline: "Replace Spotlight, clipboard tools, and 20 browser tabs with one hotkey",
      afterSubheadline: "The blazingly fast command bar for macOS and Windows — launch extensions, manage windows, paste history, and run top AI models without leaving your keyboard.",
      afterCta: "Download free",
    },
    takeaways: [
      "Naming the 3–4 separate tools your product replaces instantly anchors tangible value for visitors new to your category.",
      "A genuinely great free tier turns product design itself into your primary acquisition channel.",
      "Ecosystem breadth (plugins, integrations, extensions) is one of the strongest forms of B2B and prosumer social proof.",
      "Always surface platform support (Mac/Windows/Web) directly under a desktop download CTA.",
    ],
    relatedUseCaseSlug: "indie-hackers",
    relatedGuideSlug: "above-the-fold-hero-formula",
  },
  {
    slug: "webflow",
    name: "Webflow",
    domain: "webflow.com",
    category: "Visual web development & CMS platform",
    overall: 82,
    verdict: "Powerful visual canvas, pricing tier matrix feels like a tax form",
    roast:
      "Webflow proves you can ship agency-grade websites without begging engineering — until a founder opens /pricing and tries to decode Site Plans vs. Workspace Plans vs. Bandwidth overages.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 90,
        hook: "Demonstrates visual web mastery directly on its own canvas",
        note: "Polished motion, clean visual editor shots, and responsive layout previews showcase the exact output buyers want.",
      },
      trust: {
        score: 89,
        hook: "Massive enterprise & startup adoption logos",
        note: "Recognizable marketing teams and a huge certified agency ecosystem prove Webflow scales far past hobby sites.",
      },
      positioning: {
        score: 81,
        hook: "Moving upmarket to 'Website Experience Platform' blurs clarity",
        note: "Enterprise jargon ('Website Experience Platform') reads less crisp than the classic 'Build custom sites visually without code' wedge.",
      },
      revenue: {
        score: 68,
        hook: "Split Site + Workspace pricing confuses small teams",
        note: "Two separate billing dimensions (Workspace seats + per-site CMS/bandwidth plans) routinely stall self-serve checkouts.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Shows the live visual designer with real CSS-level control, immediately separating Webflow from rigid templates like Wix.",
        "Enterprise marketing logos validate that high-growth SaaS teams run serious SEO and demand-gen sites on Webflow.",
        "Clear free-start path lets designers test the canvas before entering a credit card.",
      ],
      whatLeaks: [
        "Shifting from plain founder English to 'Website Experience Platform' weakens the 5-second positioning hook against Framer.",
        "Dual pricing (Site Plan + Workspace Plan) causes frequent checkout hesitation and Reddit complaints.",
      ],
    },
    blindSpots: [
      {
        title: "Enterprise positioning slogan dilutes the core visual-dev promise",
        evidence: "'Website Experience Platform' sounds like Adobe Experience Manager rather than the fastest way for design/marketing teams to ship custom sites.",
        fix: "Lead with plain English: 'Build custom, high-converting marketing sites visually — without waiting on engineering sprints.'",
      },
      {
        title: "Site Plan vs. Workspace Plan billing confuses almost every new buyer",
        evidence: "Founders trying to launch 1 startup marketing site can't tell in 15 seconds whether they pay $23/mo or $23 + $19/seat.",
        fix: "Add a 2-question 'Calculate my exact monthly cost' toggle right at the top of /pricing.",
      },
      {
        title: "Head-to-head framing vs. Framer and WordPress isn't obvious on the homepage",
        evidence: "Buyers weigh Framer's Figma-like speed and WordPress's plugin depth directly against Webflow's CMS/SEO control.",
        fix: "Spell out Webflow's sweet spot clearly: 'Clean semantic HTML + structured CMS + enterprise scale — without WordPress plugin maintenance.'",
      },
    ],
    rewrite: {
      beforeHeadline: "More than a website builder",
      afterHeadline: "Build custom, SEO-ready marketing sites visually — zero engineering backlog",
      afterSubheadline: "Design with full CSS power, publish to a fast global CMS, and optimize conversions without touching WordPress plugins or waiting on dev sprints.",
      afterCta: "Start building free",
    },
    takeaways: [
      "Resist trading sharp, concrete positioning for vague 'Enterprise Experience Platform' buzzwords as you grow.",
      "If your product requires multi-dimensional pricing (seats + usage/sites), put a dead-simple cost calculator right above the plan cards.",
      "Use your own homepage craft as living proof of what your customer will achieve.",
      "Address your two sharpest rivals directly instead of letting prospects bounce to Google for 'X vs Y'.",
    ],
    relatedUseCaseSlug: "saas-landing-pages",
    relatedGuideSlug: "saas-pricing-page-mistakes",
  },
  {
    slug: "framer",
    name: "Framer",
    domain: "framer.com",
    category: "Design-first website builder",
    overall: 85,
    verdict: "Ridiculously slick craft, quiet on SEO & scaling limits",
    roast:
      "Framer makes every designer want to ditch Webflow in three seconds — just answer the CTO's two real objections before they close the tab: CMS scaling limits and code export.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 95,
        hook: "Effortless motion and Figma-grade visual polish",
        note: "Silky typography, interactive canvas demos, and refined spacing make Framer's own homepage its best salesperson.",
      },
      trust: {
        score: 84,
        hook: "Beloved by breakout AI & design-forward startups",
        note: "Showcase of gorgeous real startup sites proves you can ship a launch-ready brand page in a single afternoon.",
      },
      positioning: {
        score: 85,
        hook: "Owns 'design it like Figma, publish it live' effortlessly",
        note: "The mental model clicks instantly for anyone who has ever opened Figma, slashing perceived learning curve to zero.",
      },
      revenue: {
        score: 76,
        hook: "Low entry tier, CMS & localization add-on jumps",
        note: "Affordable entry plans hook solo founders fast, though teams scaling programmatic SEO collections bump into higher tiers quickly.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Interactive freeform canvas preview makes the 'just like Figma, but live on the web' promise visceral.",
        "Real customer showcase thumbnails double as instant social proof and template inspiration.",
        "Low-friction 'Start for free' button gets designers building in under 30 seconds.",
      ],
      whatLeaks: [
        "Founders planning 100+ SEO landing pages worry about CMS item caps, technical SEO control, and custom code flexibility.",
        "Teams wonder what happens if they later outgrow Framer and need full Next.js/React code ownership.",
      ],
    },
    blindSpots: [
      {
        title: "Technical SEO & programmatic CMS headroom isn't proven upfront",
        evidence: "Growth marketers love Framer's speed but ask whether sitemaps, schema JSON-LD, redirects, and 500+ CMS pages hold up like Next.js or Webflow.",
        fix: "Add a crisp 'Built for technical SEO' strip highlighting Lighthouse speed, custom JSON-LD, automatic sitemaps, and CMS collection scale.",
      },
      {
        title: "Pricing jumps between Mini, Basic, and Pro tiers surprise growing startups",
        evidence: "Founders start on Mini ($5–$10/mo) and hit CMS collection or redirect walls right when launching a blog or changelog.",
        fix: "Label each pricing tier with concrete site examples ('1-page waitlist' vs 'Full startup site + blog' vs 'Scaling growth site').",
      },
      {
        title: "Developer extensibility (React components) stays hidden from engineering reviewers",
        evidence: "Engineers often veto no-code builders assuming they can't drop in custom React logic.",
        fix: "Surface 'Drop in real React code components anytime' right in the mid-page workflow section.",
      },
    ],
    rewrite: {
      beforeHeadline: "The internet is your canvas.",
      afterHeadline: "Design your startup site like Figma. Publish it live in minutes.",
      afterSubheadline: "Freeform visual canvas, built-in CMS, fast technical SEO, and custom React components—no Webflow learning curve or frontend sprint required.",
      afterCta: "Start designing free",
    },
    takeaways: [
      "Anchoring your tool to a beloved mental model ('Design like Figma, publish live') eliminates onboarding anxiety.",
      "When selling to design-led founders, proactively reassure their technical co-founder on SEO, speed, and extensibility.",
      "Label pricing tiers by concrete customer stage ('Waitlist' vs 'Startup + Blog') instead of abstract tier names ('Mini', 'Basic').",
      "Real customer showcase galleries prove outcome quality far better than generic bullet lists.",
    ],
    relatedUseCaseSlug: "pre-launch-waitlists",
    relatedGuideSlug: "startup-positioning-test",
  },
  {
    slug: "airtable",
    name: "Airtable",
    domain: "airtable.com",
    category: "Connected apps & relational database platform",
    overall: 79,
    verdict: "Category pioneer buried under enterprise AI-platform buzzwords",
    roast:
      "Airtable won a generation of operators by being 'a spreadsheet with superpowers' — now your homepage reads like an enterprise ERP brochure, leaving small teams wondering if they're priced out.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 83,
        hook: "Clean enterprise polish, less immediate product joy",
        note: "Polished UI blocks and crisp grid previews, though heavy enterprise messaging adds cognitive weight above the fold.",
      },
      trust: {
        score: 90,
        hook: "Fortune 500 logos and massive ops credibility",
        note: "Deep brand equity across product, marketing, and operations leaders proves enterprise durability.",
      },
      positioning: {
        score: 73,
        hook: "Enterprise 'AI app platform' dilutes simple clarity",
        note: "Cold visitors take longer to grasp the core spreadsheet-meets-database magic compared to sharper vertical rivals like Notion or Linear.",
      },
      revenue: {
        score: 70,
        hook: "Per-seat + record-limit jumps sting growing teams",
        note: "$20+/seat team plans and record caps make small startups hesitate when comparing against Notion databases or Retool.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Visual grid-to-interface transformations still demonstrate flexible workflow power clearly.",
        "Fortune 500 social proof reassures enterprise buyers evaluating mission-critical operational apps.",
        "Free sign-up CTA keeps individual operators entering the funnel.",
      ],
      whatLeaks: [
        "Generic enterprise AI headlines hide the exact pain Airtable solves best (replacing fragile Excel/Google Sheet workflows).",
        "Record limits and per-seat pricing for view-only/lightweight collaborators remain a top buyer objection.",
      ],
    },
    blindSpots: [
      {
        title: "Opening headline swaps concrete spreadsheet relief for vague AI jargon",
        evidence: "Operators search for a smarter way to run content calendars, CRMs, and roadmaps—not 'AI-native operational transformation'.",
        fix: "Anchor the hero directly on replacing messy spreadsheets: 'Turn fragile spreadsheets into live team apps in minutes.'",
      },
      {
        title: "Per-seat cost for occasional viewers goes unaddressed",
        evidence: "Managers hesitate to roll out Airtable company-wide when every casual stakeholder triggers another $20/mo seat.",
        fix: "Clarify free read-only sharing and portal options directly beside team pricing cards.",
      },
      {
        title: "Use-case starting points feel broad rather than 1-click ready",
        evidence: "First-time visitors want to see their exact workflow (Product Roadmap, Content Ops, Asset Tracker) running immediately.",
        fix: "Put 4 clickable live mini-templates right beneath the hero so visitors experience Airtable in 10 seconds.",
      },
    ],
    rewrite: {
      beforeHeadline: "Digital operations for the AI era",
      afterHeadline: "Turn fragile spreadsheets into live, AI-powered team apps",
      afterSubheadline: "Build custom product roadmaps, CRMs, and marketing workflows on one relational database — with interfaces your whole team actually uses.",
      afterCta: "Build your first app free",
    },
    takeaways: [
      "When moving upmarket, never abandon the plain-English problem statement that made buyers love you.",
      "Flexible horizontal platforms convert dramatically better with 1-click vertical templates right above the fold.",
      "Address per-seat billing objections (viewers vs. editors) upfront before visitors bounce to cheaper rivals.",
      "Keep 'AI' tied to a tangible workflow action instead of slapping 'for the AI era' into your H1.",
    ],
    relatedUseCaseSlug: "b2b-startups",
    relatedGuideSlug: "startup-positioning-test",
  },
  {
    slug: "shopify",
    name: "Shopify",
    domain: "shopify.com",
    category: "Commerce & online storefront platform",
    overall: 88,
    verdict: "Masterclass in low-friction offer framing, quiet on true app-stack cost",
    roast:
      "'Start free, then $1/month' is one of the highest-converting SaaS trial offers on earth — just know savvy merchants still wonder how much they'll actually spend once payment fees and essential apps stack up.",
    publishedAt: "2026-12-02",
    scores: {
      design: {
        score: 90,
        hook: "High-energy merchant visuals and bold typographic scale",
        note: "Real merchant storefronts, crisp POS hardware shots, and unmistakable conversion hierarchy guide visitors cleanly to start.",
      },
      trust: {
        score: 95,
        hook: "Unbeatable proof: millions of merchants & global checkout dominance",
        note: "Shop Pay checkout conversion stats and iconic DTC + enterprise brands create near-total buyer confidence.",
      },
      positioning: {
        score: 86,
        hook: "Owns 'sell everywhere from first sale to global scale'",
        note: "Bridges solo first-time store owners and $100M+ enterprise brands smoothly without losing simplicity.",
      },
      revenue: {
        score: 81,
        hook: "Legendary $1 trial hook, hidden add-on app math",
        note: "Risk-free trial + $1/mo promo obliterates entry hesitation, though experienced merchants scrutinize app subscriptions and transaction fees.",
      },
    },
    heroAnalysis: {
      whatWorks: [
        "Irresistible low-risk offer ('Start free trial' + $1/mo starter promo) removes virtually every objection to trying today.",
        "Real merchant stores and hard checkout-conversion statistics anchor credibility in tangible revenue.",
        "Single-field email capture right in the hero creates zero-friction momentum.",
      ],
      whatLeaks: [
        "Experienced WooCommerce or Squarespace switchers worry about hidden monthly costs from paid themes, apps, and third-party gateway fees.",
        "Migrating existing product catalogs and SEO URLs without losing Google rankings isn't reassured early enough.",
      ],
    },
    blindSpots: [
      {
        title: "True 'all-in monthly cost' objection for switching merchants",
        evidence: "Merchants comparing Shopify against WooCommerce routinely cite $100–$300/mo in stacked third-party apps.",
        fix: "Highlight everything built in free out of the box (email, forms, Shop Pay, analytics, abandoned-cart recovery) right beside plan tiers.",
      },
      {
        title: "SEO URL preservation during store migrations goes unmentioned in top screens",
        evidence: "Established stores doing $20k+/mo fear losing organic Google traffic if URL structures (/products/, /collections/) change.",
        fix: "Add a 'Migrate with automatic 301 redirects & zero SEO drop' reassurance block for switching merchants.",
      },
      {
        title: "Solo creator vs. enterprise Plus paths compete in navigation",
        evidence: "Mid-market retail VPs and side-hustle starters have completely different questions about checkout customization and B2B wholesale.",
        fix: "Keep a crisp dual track ('Starting a store' vs. 'Switching / Scaling $1M+') immediately below the hero.",
      },
    ],
    rewrite: {
      beforeHeadline: "Be the next big thing",
      afterHeadline: "Launch and scale your online store with the highest-converting checkout on earth",
      afterSubheadline: "Start free, build your storefront in minutes, and sell online, on social, and in person — backed by Shop Pay and built-in marketing tools.",
      afterCta: "Start free trial",
    },
    takeaways: [
      "Ultra-low-friction introductory offers (free trial + $1 intro) crush hesitation when paired with a single-input hero CTA.",
      "Quantified conversion proof ('highest-converting checkout') turns platform scale into a personal revenue benefit for the buyer.",
      "Whenever your ecosystem relies on paid plugins/apps, explicitly list what's included free out of the box.",
      "Reassure switching buyers about data import and zero SEO disruption before asking them to move.",
    ],
    relatedUseCaseSlug: "saas-landing-pages",
    relatedGuideSlug: "social-proof-without-big-logos",
  },
];

export function getTeardown(slug: string): StartupTeardown | undefined {
  return TEARDOWNS.find((t) => t.slug === slug);
}
