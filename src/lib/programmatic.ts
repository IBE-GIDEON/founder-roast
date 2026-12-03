export interface IndustryRoastData {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  publishedAt: string;
  buyerPsychology: string;
  aiSummary: string;
  benchmarks: { label: string; value: string }[];
  blindSpots: { title: string; whyItHurts: string; fix: string }[];
  beforeAfter: { before: string; after: string; note: string };
  faqs: [string, string][];
  relatedTeardowns: string[];
}

export interface FeedbackCategoryData {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  publishedAt: string;
  heroHeading: string;
  heroIntro: string;
  aiSummary: string;
  whatWeAudit: string[];
  commonTraps: { title: string; detail: string }[];
  faqs: [string, string][];
  relatedGuideSlug: string;
}

export interface LaunchChecklistGroup {
  phase: string;
  items: { id: string; task: string; why: string }[];
}

export interface LaunchChecklistData {
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  publishedAt: string;
  heroHeading: string;
  heroIntro: string;
  aiSummary: string;
  groups: LaunchChecklistGroup[];
  faqs: [string, string][];
  relatedGuideSlug: string;
}

export const INDUSTRY_ROASTS: IndustryRoastData[] = [
  {
    slug: "fintech",
    name: "Fintech & Payments Startups",
    shortName: "Fintech",
    metaTitle: "Fintech Startup Roast: Landing Page & Trust Audit for Finance Startups",
    metaDescription:
      "Get an AI landing page roast tailored to fintech & payments startups. Audits regulatory trust proof, fee transparency, security compliance, and live competitor positioning.",
    keywords: ["fintech startup roast", "fintech landing page audit", "payments startup landing page review", "fintech conversion optimization"],
    publishedAt: "2026-12-02",
    buyerPsychology: "Finance buyers assume risk by default—one vague fee line, missing bank-partner disclosure, or thin security section kills signups immediately.",
    aiSummary: "Fintech landing pages win by pairing instant fee/workflow clarity with unmistakable regulatory, custody, and encryption trust signals above the fold. Founder Roast audits fintech homepages and /pricing pages against live rivals like Stripe, Brex, and Mercury in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "Hidden fees or unclear bank/custody partner" },
      { label: "Hero must-have", value: "Exact fee math + SOC 2 / PCI / FDIC disclosure" },
      { label: "CTA sweet spot", value: "Sandbox / instant account preview alongside sales" },
    ],
    blindSpots: [
      { title: "Hiding fee structures behind 'Contact Sales'", whyItHurts: "CFOs and founders comparing payment rails bounce immediately if they can't estimate bps or FX markup.", fix: "Publish a clean sample transaction fee line or comparison calculator right on /pricing." },
      { title: "Burying bank partner, PCI-DSS, or SOC 2 disclosures in tiny footer text", whyItHurts: "Moving money requires instant regulatory confidence before anyone clicks Open Account.", fix: "Place a concise compliance & security bar directly beneath the hero CTA." },
      { title: "Abstract 'future of finance' headlines", whyItHurts: "Buyers don't switch treasury or billing stacks for poetry—they switch to save reconciliation hours or basis points.", fix: "Lead with the exact financial workflow and concrete cost/time win." },
    ],
    beforeAfter: {
      before: "Reimagining modern financial infrastructure for ambitious businesses",
      after: "Automate multi-currency vendor payouts with 0.35% FX — zero wire fees",
      note: "Replaces vague fintech jargon with concrete cost savings and the exact workflow replaced.",
    },
    faqs: [
      ["What does Founder Roast check on a fintech landing page?", "Trust & compliance cues (SOC 2, PCI, bank partners), pricing/fee clarity, onboarding friction, visual product proof, and live positioning against fintech competitors."],
      ["Does a pre-launch fintech waitlist need compliance proof?", "Even pre-launch, stating your planned regulated banking partner, encryption model, and supported geographies drastically raises waitlist quality."],
      ["How fast is the fintech landing page roast?", "About 45 seconds for your free score, Blind Spot #1, and live competitor benchmark."],
      ["Can I specify direct fintech rivals to compare against?", "Yes—enter up to 3 competitor domains (like stripe.com or mercury.com) in the optional competitors field."],
    ],
    relatedTeardowns: ["stripe", "linear"],
  },
  {
    slug: "healthtech",
    name: "Healthtech & Digital Health Startups",
    shortName: "Healthtech",
    metaTitle: "Healthtech Startup Roast: Landing Page & HIPAA Trust Audit",
    metaDescription:
      "AI landing page roast for healthtech, clinical SaaS, and digital health startups. Checks HIPAA/BAA clarity, clinical proof, EHR integration visibility, and demo friction.",
    keywords: ["healthtech startup roast", "healthtech landing page review", "medical saas conversion audit", "digital health website critique"],
    publishedAt: "2026-12-02",
    buyerPsychology: "Clinic directors and health-system buyers filter out every vendor that looks consumer-grade or fails to mention HIPAA, BAA availability, and EHR workflows upfront.",
    aiSummary: "Healthtech landing pages fail when they borrow generic SaaS buzzwords without proving HIPAA compliance, EHR compatibility (Epic, Athenahealth), and real clinician time saved. Founder Roast audits healthtech URLs in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "Missing HIPAA / BAA / clinical validation signals" },
      { label: "Hero must-have", value: "Clinician role + EHR integration + time saved" },
      { label: "CTA sweet spot", value: "Interactive sample note / 15-min clinical walkthrough" },
    ],
    blindSpots: [
      { title: "Zero HIPAA / BAA reassurance above the fold", whyItHurts: "Healthcare buyers won't even book a discovery call if patient-data privacy looks like an afterthought.", fix: "Surface HIPAA compliance, signed BAA availability, and zero-PHI model training right under the primary CTA." },
      { title: "Unclear buyer separation (Clinicians vs. Patients vs. Practice Admins)", whyItHurts: "Mixing patient benefits with clinic-billing ROI confuses both audiences in the first 5 seconds.", fix: "Commit the hero strictly to your paying buyer and route secondary personas cleanly." },
      { title: "No mention of EHR integrations", whyItHurts: "Double data entry kills clinical tool adoption—buyers immediately ask if it syncs with Epic, DrChrono, or Athena.", fix: "Display supported EHR integration badges directly beneath the hero visual." },
    ],
    beforeAfter: {
      before: "AI-powered care coordination for modern healthcare organizations",
      after: "Finish patient chart notes in 90 seconds — HIPAA-compliant sync to Epic & Athena",
      note: "Speaks directly to clinician burnout, compliance, and existing EHR workflow.",
    },
    faqs: [
      ["Does Founder Roast understand clinical and B2B healthtech positioning?", "Yes—it evaluates audience clarity, security/compliance proof, live competitor comparison, and unanswered procurement objections."],
      ["Is 'Book a demo' okay for enterprise healthtech?", "Yes for hospital systems, provided you pair it with an ungated 60-second product walkthrough or sample workflow so clinicians can self-qualify first."],
      ["Does Founder Roast access any private patient data?", "Never—it only reads your public marketing website (homepage, /pricing, /features, /about)."],
      ["Can I check how my page compares to rival clinical tools?", "Yes, we automatically crawl live direct competitors or up to 3 domains you specify."],
    ],
    relatedTeardowns: ["notion", "cal-com"],
  },
  {
    slug: "edtech",
    name: "Edtech & Learning Platforms",
    shortName: "Edtech",
    metaTitle: "Edtech Startup Roast: Landing Page Audit for Learning & Course Platforms",
    metaDescription:
      "Roast your edtech or learning startup landing page in 45 seconds. Checks learner outcomes, institution vs. student clarity, proof metrics, and pricing friction.",
    keywords: ["edtech startup roast", "edtech landing page review", "online learning startup audit", "edtech conversion optimization"],
    publishedAt: "2026-12-02",
    buyerPsychology: "Learners care about career or exam outcomes; school and L&D buyers care about completion rates, admin dashboards, and LMS integrations.",
    aiSummary: "Edtech startups stall when their homepage sells 'courses and content' instead of concrete skill outcomes, completion proof, and frictionless previews. Founder Roast diagnoses edtech funnels in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "No student outcome proof or interactive lesson preview" },
      { label: "Hero must-have", value: "Measurable skill/exam outcome + free sample lesson" },
      { label: "CTA sweet spot", value: "Try lesson #1 free (zero credit card)" },
    ],
    blindSpots: [
      { title: "Selling 'features' instead of tangible learner outcomes", whyItHurts: "Nobody wants 'AI flashcards'—they want to pass the bar exam or land a senior engineering offer faster.", fix: "Anchor the H1 on the concrete outcome achieved and timeline." },
      { title: "Gating 100% of curriculum behind signup or paywall", whyItHurts: "Buyers can't judge teaching quality without seeing one real lesson or interactive exercise.", fix: "Embed a 60-second ungated sample exercise right below the hero." },
      { title: "Mixing B2C student pitch with B2B school/team procurement", whyItHurts: "Individual learners and L&D managers care about totally different metrics and pricing.", fix: "Use one sharp hero for your primary revenue channel with a clean top-nav path for institutions." },
    ],
    beforeAfter: {
      before: "Personalized AI learning platform for the next generation",
      after: "Master SQL & Python in 15 minutes a day with real browser coding drills",
      note: "Names the exact skills, daily time commitment, and interactive format.",
    },
    faqs: [
      ["Does Founder Roast work for cohort courses, SaaS LMS tools, and AI tutors?", "Yes—any public edtech landing page works, from solo course platforms to B2B corporate L&D SaaS."],
      ["What social proof converts best in edtech?", "Specific learner transformations (exam scores, promotions, hours saved grading) paired with real student or instructor names."],
      ["How fast do I get my score?", "Around 45 seconds with zero account creation."],
      ["Will it check my pricing tiers too?", "Yes—it crawls your /pricing page and compares it directly against live edtech competitors."],
    ],
    relatedTeardowns: ["loom", "notion"],
  },
  {
    slug: "ecommerce-saas",
    name: "E-Commerce & Shopify SaaS Startups",
    shortName: "E-Commerce SaaS",
    metaTitle: "E-Commerce & Shopify SaaS Startup Roast: Landing Page Conversion Audit",
    metaDescription:
      "Get an AI landing page roast built for Shopify apps and e-commerce SaaS. Audits ROI math, merchant proof, 1-click store install clarity, and competitor pricing.",
    keywords: ["ecommerce saas startup roast", "shopify app landing page review", "dtc saas conversion audit", "ecommerce tool landing page"],
    publishedAt: "2026-12-02",
    buyerPsychology: "E-commerce operators think purely in revenue lift, ROAS, AOV, and zero store-speed lag—if you don't show payback math in 5 seconds, they move on.",
    aiSummary: "Shopify and DTC SaaS tools convert fastest when their hero quantifies direct revenue lift, shows real storefront UI, and promises zero theme-speed slowdown. Founder Roast benchmarks your page against live e-commerce SaaS rivals in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "No quantified merchant revenue lift or Shopify rating proof" },
      { label: "Hero must-have", value: "Concrete AOV/LTV/conversion metric + 'Zero speed impact'" },
      { label: "CTA sweet spot", value: "Install free on Shopify / Connect store in 2 mins" },
    ],
    blindSpots: [
      { title: "Missing ROI math anchored to merchant revenue", whyItHurts: "Store owners pay $99/mo effortlessly for a tool that adds $2,000/mo in recovered carts—if you prove the math.", fix: "Lead with concrete merchant outcomes ('Recover 18% more abandoned carts') instead of feature lists." },
      { title: "Unanswered theme-speed & setup-effort fears", whyItHurts: "Merchants hate bloated apps that tank Core Web Vitals or require Liquid developers.", fix: "Add a crisp '1-click Shopify App Embed · Zero theme code · <5KB script' trust line under the CTA." },
      { title: "Pricing based on confusing order-volume cliffs", whyItHurts: "Fast-growing DTC brands fear sudden overage bills during Black Friday spikes.", fix: "Display transparent order/revenue tiers with clear upgrade caps." },
    ],
    beforeAfter: {
      before: "Unlock smarter customer engagement for your online store",
      after: "Turn 1-time Shopify buyers into repeat subscribers — 2-minute install, zero theme lag",
      note: "Names the platform, concrete business outcome, and kills speed/install objections instantly.",
    },
    faqs: [
      ["Does Founder Roast work for Shopify App Store landing pages and standalone DTC SaaS?", "Yes—paste your marketing site URL to audit hero clarity, pricing tiers, merchant proof, and competitor positioning."],
      ["What competitors does it compare against?", "It discovers live rivals in your exact e-commerce category (email/SMS, reviews, upsells, returns, analytics) or lets you enter up to 3 directly."],
      ["Can it spot pricing friction vs. rival Shopify apps?", "Yes—it crawls live /pricing pages to compare free tiers, entry prices, and value metrics side-by-side."],
      ["Is the initial roast free?", "Yes, free score + 5 sub-score hooks + Blind Spot #1 + 1 competitor teardown with no signup."],
    ],
    relatedTeardowns: ["shopify", "posthog"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity & Compliance Startups",
    shortName: "Cybersecurity",
    metaTitle: "Cybersecurity Startup Roast: B2B Security Landing Page Audit",
    metaDescription:
      "AI landing page roast for cybersecurity, DevSecOps, and compliance startups. Cuts through vague 'zero-trust' buzzwords and audits CISO proof, architecture clarity, and CTAs.",
    keywords: ["cybersecurity startup roast", "security saas landing page review", "b2b cybersecurity cro audit", "devsecops website critique"],
    publishedAt: "2026-12-02",
    buyerPsychology: "CISOs and security engineers are the most skeptical buyers on earth—every FUD cliché ('AI-powered next-gen zero-trust defense') actively lowers credibility.",
    aiSummary: "Cybersecurity landing pages convert technical buyers by replacing vague threat clichés with exact attack-surface scope, deployment architecture (agentless vs. agent), and transparent compliance proof. Founder Roast audits security sites in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "Buzzword-stuffed FUD with zero architecture clarity" },
      { label: "Hero must-have", value: "Exact threat/compliance scope + deployment model + stack" },
      { label: "CTA sweet spot", value: "Run free read-only scan / interactive sandbox + demo" },
    ],
    blindSpots: [
      { title: "Opening with generic 'AI-powered zero-trust' slogans", whyItHurts: "CISOs see 40 identical pitches a week and ignore any vendor that doesn't state exact scope in sentence one.", fix: "Name the exact surface, cloud stack, and deployment time ('Agentless AWS IAM drift detection in 5 minutes')." },
      { title: "Zero technical transparency before forcing a 45-minute SDR call", whyItHurts: "Security engineers evaluate docs, permissions required, and architecture diagrams before talking to sales.", fix: "Link directly to public Docs, Trust Center, and a read-only interactive demo beside 'Book a demo'." },
      { title: "Missing own security posture proof", whyItHurts: "A security startup without a visible SOC 2 Type II / ISO 27001 Trust Center link raises immediate red flags.", fix: "Put your Trust Center and security disclosures directly in the top nav and hero strip." },
    ],
    beforeAfter: {
      before: "Next-generation AI cybersecurity platform protecting modern enterprises",
      after: "Detect leaked secrets and risky AWS IAM changes in real time — agentless 5-min setup",
      note: "Replaces hollow FUD with concrete threat scope, cloud stack, and low-friction deployment.",
    },
    faqs: [
      ["Why do cybersecurity websites often score poorly on Positioning?", "Because most copy reads identically ('unified AI threat platform'), failing the 5-second test against both incumbents and emerging tools."],
      ["Does Founder Roast penalize 'Book a demo' on enterprise security sites?", "It evaluates whether you also give technical evaluators a low-friction path (docs, architecture overview, or sandbox) to build trust before booking."],
      ["Can it audit our /pricing and /features pages?", "Yes—it automatically crawls homepage, /pricing, /features, and /about."],
      ["Are reports kept private?", "Yes—report links are noindexed by default and full reports stay behind a signed private unlock URL."],
    ],
    relatedTeardowns: ["supabase", "vercel"],
  },
  {
    slug: "hr-recruiting",
    name: "HR Tech & Recruiting Startups",
    shortName: "HR & Recruiting",
    metaTitle: "HR Tech & Recruiting Startup Roast: Landing Page Conversion Audit",
    metaDescription:
      "Roast your HR tech, ATS, payroll, or recruiting startup landing page in 45 seconds. Checks ATS integrations, time-to-hire ROI, pricing clarity, and live rivals.",
    keywords: ["hr tech startup roast", "recruiting saas landing page audit", "ats startup website review", "hr software conversion optimization"],
    publishedAt: "2026-12-02",
    buyerPsychology: "Heads of People and Recruiting leads already juggle Greenhouse, Lever, Rippling, and Slack—they only adopt tools that prove fast setup and clear hours saved per hire.",
    aiSummary: "HR tech and recruiting landing pages win when they prove seamless ATS/HRIS sync, quantify recruiter hours or cost-per-hire saved, and show transparent per-seat or flat-team pricing. Founder Roast audits HR SaaS pages in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "Unclear ATS/HRIS integrations & hidden team pricing" },
      { label: "Hero must-have", value: "Exact hiring bottleneck + ATS badges + sample UI" },
      { label: "CTA sweet spot", value: "Try free with 1 active role / interactive product tour" },
    ],
    blindSpots: [
      { title: "Pitching 'better hiring' instead of one acute funnel bottleneck", whyItHurts: "Sourcing, screening, interview scheduling, and onboarding are separate budgets—vague copy loses all four.", fix: "Own one painful stage in the H1 (e.g. 'Screen 300 engineering applicants in 10 minutes without bias')." },
      { title: "Hiding ATS/HRIS integration support", whyItHurts: "Recruiters refuse tools that force manual CSV exports out of Greenhouse, Ashby, or Lever.", fix: "Show '2-way sync with Greenhouse, Ashby, Lever & Workday' right below the CTA." },
      { title: "Confusing per-candidate vs. per-recruiter pricing", whyItHurts: "Hiring volume fluctuates wildly—unpredictable pricing scares off lean startups.", fix: "Anchor simple flat-monthly or per-open-role tiers transparently on /pricing." },
    ],
    beforeAfter: {
      before: "Transform your talent acquisition experience with AI",
      after: "Auto-schedule multi-panel candidate interviews straight inside Ashby & Greenhouse",
      note: "Targets a real daily headache and names exact ATS integrations upfront.",
    },
    faqs: [
      ["What HR tech categories does Founder Roast work for?", "Recruiting tools, ATS plugins, interview copilots, global payroll, onboarding, performance management, and employee engagement SaaS."],
      ["Does it compare against big incumbents like Rippling or Ashby?", "Yes—it identifies direct live competitors (or uses the 1–3 domains you enter) and compares positioning, proof, CTAs, and pricing."],
      ["How long does an audit take?", "Roughly 45 seconds for the complete free preview."],
      ["Do I get rewritten hero copy?", "Yes—every full report includes a copy-ready Before/After hero rewrite plus an AI Fix Prompt."],
    ],
    relatedTeardowns: ["cal-com", "loom"],
  },
  {
    slug: "martech",
    name: "Marketing & Sales Tech Startups",
    shortName: "Martech & Sales",
    metaTitle: "Martech & Sales Tech Startup Roast: Conversion & Positioning Audit",
    metaDescription:
      "AI landing page roast for martech, outbound, CRM, and GTM startups. Stand out in the most crowded software category with sharp positioning and competitor teardowns.",
    keywords: ["martech startup roast", "sales tech landing page audit", "gtm saas website review", "b2b marketing tool conversion"],
    publishedAt: "2026-12-02",
    buyerPsychology: "Marketers and sales leaders are professional skeptics who spot copywriting fluff instantly and have 20 competing tools bookmarked in the same browser window.",
    aiSummary: "Martech and sales tech is the most crowded niche in SaaS. Landing pages convert only when they name the exact CRM/channel workflow, quantify pipeline or hours gained, and differentiate head-on against free or incumbent tools. Founder Roast audits martech sites in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "Me-too 'AI GTM platform' copy indistinguishable from 50 rivals" },
      { label: "Hero must-have", value: "Named CRM stack (HubSpot/Salesforce) + sharp wedge" },
      { label: "CTA sweet spot", value: "Run free sample enrichment/audit or 3-credit trial" },
    ],
    blindSpots: [
      { title: "Looking identical to every other AI outbound/CRM wrapper", whyItHurts: "RevOps and CMOs ignore generic '10x your pipeline with AI' claims on reflex.", fix: "Show the exact input → output diff in the hero and name the specific competitor pain you eliminate." },
      { title: "Zero CRM integration clarity above the fold", whyItHurts: "If data doesn't write back cleanly to HubSpot or Salesforce without overwriting fields, RevOps blocks the purchase.", fix: "Highlight safe, field-level HubSpot/Salesforce sync right next to the hero visual." },
      { title: "Opaque credit-based pricing traps", whyItHurts: "Buyers burned by credit-burn platforms demand plain-English pricing math.", fix: "Show concrete examples ('1,000 verified contacts = $49/mo · unused credits roll over')." },
    ],
    beforeAfter: {
      before: "Supercharge your go-to-market engine with autonomous AI agents",
      after: "Enrich inbound HubSpot signups & route enterprise leads in Slack in 8 seconds",
      note: "Replaces hype with an unmistakable, high-value RevOps automation.",
    },
    faqs: [
      ["Can I inspect a real sales-tech roast example?", "Yes! Open /r/sample to explore our completely unlocked RelayNote (AI sales meeting notes) report across all 8 sections."],
      ["Does Founder Roast compare my pricing against free-tier rivals?", "Yes—it crawls competitors' live /pricing pages so you see exactly how buyers benchmark your offer."],
      ["How does it help with GTM positioning?", "It scores Positioning out of 100, exposes buried differentiators, and writes a sharper Before/After hero."],
      ["Is signup required for the free roast?", "No signup—paste your URL and watch live checks run in 45 seconds."],
    ],
    relatedTeardowns: ["resend", "posthog"],
  },
  {
    slug: "climate-tech",
    name: "Climate & Energy Tech Startups",
    shortName: "Climate Tech",
    metaTitle: "Climate Tech Startup Roast: Commercial Landing Page & Positioning Audit",
    metaDescription:
      "AI landing page roast for climate tech, carbon accounting, and clean energy software startups. Turns mission statements into clear commercial ROI and buyer conversion.",
    keywords: ["climate tech startup roast", "cleantech landing page review", "esg saas website audit", "climate software conversion"],
    publishedAt: "2026-12-02",
    buyerPsychology: "Enterprise sustainability and operations buyers care about mission—but they get budget approved on audit compliance (CSRD/SEC), energy cost reduction, and deployment speed.",
    aiSummary: "Climate tech landing pages often lead with planetary mission slogans while burying the actual software workflow and CFO payback case. Founder Roast audits climate & energy SaaS pages to sharpen buyer clarity and commercial proof in 45 seconds.",
    benchmarks: [
      { label: "Top trust killer", value: "Mission-only hero copy that hides what the product actually does" },
      { label: "Hero must-have", value: "Concrete commercial/compliance outcome + real software UI" },
      { label: "CTA sweet spot", value: "Interactive ROI/emissions preview + expert scoping call" },
    ],
    blindSpots: [
      { title: "Leading with a planetary mission statement instead of the product", whyItHurts: "Procurement leads spend 15 seconds trying to figure out if you sell hardware, consulting, or SaaS.", fix: "State the exact product category and buyer ROI in the H1; put the mission in the supporting narrative." },
      { title: "Missing regulatory standard badges (GHG Protocol, CSRD, ISO 14064)", whyItHurts: "Sustainability managers need audit-grade methodology proof before trusting automated calculations.", fix: "Add a crisp methodology & compliance bar directly beneath the hero." },
      { title: "Zero case-study numbers showing cost or time saved", whyItHurts: "CFOs approve climate budgets faster when paired with hard operational savings.", fix: "Highlight 1–2 concrete pilot metrics ('Cut CSRD audit prep from 14 weeks to 9 days')." },
    ],
    beforeAfter: {
      before: "Accelerating the global transition to a net-zero future",
      after: "Audit-ready Scope 1–3 carbon reporting for European manufacturers — CSRD-compliant in weeks",
      note: "Immediately clarifies software category, target buyer, regulation, and speed.",
    },
    faqs: [
      ["Does Founder Roast work for B2B climate software and hardware-enabled startups?", "Yes—any public commercial landing page benefits from clearer buyer positioning, proof placement, and competitor framing."],
      ["Why do climate tech sites often score lower on Positioning?", "Because inspiring mission copy often replaces plain-English product clarity, leaving buyers unsure what they're actually buying."],
      ["How fast is the audit?", "Under a minute, starting free with no login."],
      ["Can I add our exact climate-tech competitors?", "Yes—enter up to 3 rival domains in the optional competitor field."],
    ],
    relatedTeardowns: ["airtable", "stripe"],
  },
];

export const FEEDBACK_CATEGORIES: FeedbackCategoryData[] = [
  {
    slug: "landing-page",
    name: "Landing Page Feedback",
    shortName: "Landing Page",
    metaTitle: "Instant Startup Landing Page Feedback: Free AI Roast & 40-Signal Audit",
    metaDescription:
      "Get brutally honest startup landing page feedback in 45 seconds. Checks above-the-fold clarity, visual hierarchy, social proof, CTA strength, and live competitors.",
    keywords: ["landing page feedback", "startup landing page feedback", "get feedback on landing page", "free landing page critique"],
    publishedAt: "2026-12-02",
    heroHeading: "Instant startup landing page feedback without waiting on Reddit threads.",
    heroIntro: "Post your URL on a forum and you get five vague comments two days later. Paste it here for structured, evidence-backed landing page feedback benchmarked live against your competitors in 45 seconds.",
    aiSummary: "Founder Roast gives structured landing page feedback across 40+ conversion signals—scoring Design, Trust, Positioning, and Revenue out of 100 while showing your #1 blind spot and a live competitor Page vs page comparison.",
    whatWeAudit: [
      "5-second above-the-fold headline & subheadline clarity",
      "Hero visual proof vs. abstract gradient/stock fluff",
      "Primary CTA friction, risk-reversal micro-copy, and fold placement",
      "Social proof density (testimonials, inline SVG & image logos, security cues)",
      "Live side-by-side comparison against your direct competitors' homepages",
    ],
    commonTraps: [
      { title: "Founder curse of knowledge", detail: "After staring at your own page for months, internal jargon feels obvious to you while cold visitors bounce in 5 seconds." },
      { title: "Polite peer feedback bias", detail: "Friends and fellow founders praise your color palette while politely skipping the confusing offer." },
      { title: "Auditing in a vacuum", detail: "Your page isn't judged alone—buyers have three competitors open in adjacent tabs." },
    ],
    faqs: [
      ["How is automated landing page feedback better than asking on Reddit?", "It runs in 45 seconds, reads your /pricing and /features pages too, benchmarks live competitors, and never gives contradictory drive-by opinions."],
      ["What do I get in the free feedback?", "Overall score /100, all 5 sub-score hooks, Blind Spot #1 with evidence & fix, 1 full competitor teardown, and the Page vs page table."],
      ["Will it give me replacement copy?", "Yes—the full report includes a complete Before/After rewritten hero and an AI Fix Prompt."],
      ["Can I check if my updates fixed the feedback?", "Yes—run a Fix Check on the exact original findings and get 50% refunded if everything is cleared."],
    ],
    relatedGuideSlug: "landing-page-roast-checklist",
  },
  {
    slug: "mvp",
    name: "MVP & Beta Product Feedback",
    shortName: "MVP & Beta",
    metaTitle: "Startup MVP Feedback: Validate Your Beta Positioning & Offer in 45s",
    metaDescription:
      "Get fast, actionable startup MVP feedback before scaling engineering. Audits whether cold users understand your beta wedge, trust you enough to try, and see why you beat incumbents.",
    keywords: ["mvp feedback", "startup mvp feedback", "beta product feedback tool", "validate mvp landing page"],
    publishedAt: "2026-12-02",
    heroHeading: "Honest MVP feedback before you spend three months building the wrong features.",
    heroIntro: "Early MVPs rarely fail from missing settings screens—they fail because first-time users can't tell what job the beta solves or why they should switch from spreadsheets today.",
    aiSummary: "Founder Roast delivers rapid MVP and beta product feedback from your public URL, diagnosing core problem urgency, feature gaps vs. live competitors, trust deficits with zero big logos, and friction blocking early testers.",
    whatWeAudit: [
      "Whether your MVP's core single-job wedge is crystal clear above the fold",
      "Feature gaps vs. established competitors (which gaps matter now vs. noise)",
      "How to build credibility when you don't have Fortune 500 logos yet",
      "Friction blocking early adopters from trying your beta immediately",
    ],
    commonTraps: [
      { title: "Building features instead of clarifying the wedge", detail: "Shipping 10 extra features won't lift signups if visitors still don't grasp feature #1." },
      { title: "Hiding behind 'Coming Soon' with no visual proof", detail: "Even a 15-second Loom GIF or annotated mockup converts 3× better than a blank email box." },
      { title: "Under-pricing or hiding pricing completely", detail: "Testing a real price anchor early reveals genuine willingness to pay vs. freebie hunters." },
    ],
    faqs: [
      ["My MVP only has one landing page and a simple app—can Founder Roast audit it?", "Yes! Early-stage single-page MVPs and waitlists get massive value from sharp positioning, competitor benchmarking, and trust upgrades."],
      ["Will it roast my tiny feature list unfairly against big incumbents?", "No—it highlights your sharp niche advantage ('you do better') alongside the critical table-stakes gaps actually blocking trials."],
      ["How do I build trust on an MVP with zero customer logos?", "Read our Social Proof Without Big Logos guide (/guides/social-proof-without-big-logos) and use Founder Roast's tailored trust fixes."],
      ["Is the initial MVP feedback free?", "Yes, completely free with zero signup."],
    ],
    relatedGuideSlug: "social-proof-without-big-logos",
  },
  {
    slug: "pricing-page",
    name: "Pricing Page Feedback",
    shortName: "Pricing Page",
    metaTitle: "SaaS Pricing Page Feedback: Catch Revenue Leaks & Tier Friction in 45s",
    metaDescription:
      "Get instant AI feedback on your startup's /pricing page. Crawls your live tiers and competitors' /pricing pages to expose hidden friction, weak anchoring, and missing risk reversal.",
    keywords: ["pricing page feedback", "saas pricing page review", "pricing page critique", "improve pricing page conversion"],
    publishedAt: "2026-12-02",
    heroHeading: "Pricing page feedback grounded in your live tiers and your competitors' prices.",
    heroIntro: "Your /pricing page is where high-intent visitors pull out their credit card—or quietly close the tab. Founder Roast crawls your verified pricing cards alongside your direct competitors' /pricing pages to find every revenue leak.",
    aiSummary: "Founder Roast reads both your /pricing page and live competitors' /pricing pages (with JS toggle fallback), scoring Revenue potential out of 100 and exposing tier confusion, missing free paths, weak anchoring, and checkout objections.",
    whatWeAudit: [
      "Verified live pricing extraction (strips crossed-out & demo mockup numbers)",
      "Direct price comparison against live rivals in the Page vs page table",
      "Free tier / trial / demo-gate friction analysis",
      "Risk reversal, billing cadence clarity, and unanswered checkout objections",
    ],
    commonTraps: [
      { title: "Gating entry pricing behind 'Contact Sales'", detail: "Self-serve buyers leave immediately when competitors publish transparent starting tiers." },
      { title: "Pricing yourself against free-tier leaders without a clear wedge", detail: "If a rival is $0, your headline and pricing card must anchor ROI against a bigger budget." },
      { title: "Zero guarantee or cancellation reassurance near checkout", detail: "Last-second buyer hesitation spikes when refund/cancel terms are buried in /terms." },
    ],
    faqs: [
      ["Can Founder Roast read JavaScript monthly/annual pricing toggles?", "Yes—if raw HTML pricing is thin or JS-rendered, our crawler automatically falls back to a rendered read of your /pricing page."],
      ["Do you also have a free self-audit pricing calculator?", "Yes! Try our interactive 12-point SaaS Pricing Page Audit Calculator at /tools/pricing-page-audit."],
      ["Does it check my competitors' pricing pages too?", "Yes—we fetch rivals' /pricing pages directly so your comparison table reflects real current pricing."],
      ["Can I test a pricing-page update afterward?", "Yes, run a Fix Check after shipping your changes to verify every revenue finding is resolved."],
    ],
    relatedGuideSlug: "saas-pricing-page-mistakes",
  },
  {
    slug: "startup-idea",
    name: "Startup Idea Feedback",
    shortName: "Startup Idea",
    metaTitle: "Brutally Honest Startup Idea Feedback: AI Market, Moat & Graveyard Check",
    metaDescription:
      "Stop getting polite nods from friends. Get objective AI startup idea feedback scoring problem urgency, timing, pricing power, moat, distribution, and failed predecessors.",
    keywords: ["startup idea feedback", "honest feedback on startup idea", "ai startup idea critique", "evaluate startup idea"],
    publishedAt: "2026-12-02",
    heroHeading: "Brutally honest startup idea feedback from live market data—not polite friends.",
    heroIntro: "Every startup sounds promising in a pitch deck. Founder Roast evaluates your live URL against real winning competitors and confirmed startups in the graveyard so you get the exact investor critique before burning a year.",
    aiSummary: "Founder Roast scores your startup idea out of 100 across Problem, Timing, Money, Moat, and Distribution, pairs it with the hardest investor question you'll face, and checks historical startup shutdowns in your market.",
    whatWeAudit: [
      "Problem urgency & budget ownership",
      "Market timing & platform-risk threats from incumbents",
      "Monetization power vs. free-tier competitors",
      "Defensible moat & customer-acquisition distribution paths",
      "Verified startup graveyard lessons from companies that tried and died",
    ],
    commonTraps: [
      { title: "Validating with people who won't pay", detail: "Compliments from peers cost $0—real market positioning must survive skeptical budget holders." },
      { title: "Ignoring dead predecessors", detail: "Many 'brand new' ideas were tried 3–6 years ago and died on a repeatable distribution trap." },
      { title: "Building a thin feature instead of a sticky workflow", detail: "Incumbent platform updates erase standalone wrappers unless you own deep workflow context." },
    ],
    faqs: [
      ["How do I get startup idea feedback if I only have a waitlist?", "Paste your waitlist or landing page URL—Founder Roast analyzes the value proposition, audience, pricing signals, and competitive landscape immediately."],
      ["What is the 'hard investor question'?", "The single toughest, most realistic objection a skeptical seed investor or buyer will ask about your moat, distribution, or free-tier competition."],
      ["How does the startup graveyard check work?", "We verify dead or shut-down startups in your category (never falsely flagging live WAF-protected companies) and distill the concrete lesson for your strategy."],
      ["Can I get started free?", "Yes—your overall score, Idea sub-score hook, Blind Spot #1, and 1 live competitor teardown are free."],
    ],
    relatedGuideSlug: "startup-positioning-test",
  },
  {
    slug: "positioning",
    name: "Positioning & Messaging Feedback",
    shortName: "Positioning & Copy",
    metaTitle: "Startup Positioning & Messaging Feedback: Pass the 5-Second Clarity Test",
    metaDescription:
      "Get razor-sharp positioning and messaging feedback in 45 seconds. Uncovers buried differentiators, flags generic SaaS buzzwords, and rewrites your entire hero section.",
    keywords: ["startup positioning feedback", "messaging feedback tool", "saas positioning critique", "landing page copy feedback"],
    publishedAt: "2026-12-02",
    heroHeading: "Positioning & messaging feedback that finds your buried differentiator.",
    heroIntro: "Nine times out of ten, a startup's sharpest differentiator is hiding in section five while the H1 recycles generic AI productivity jargon. Founder Roast pinpoints exact positioning leaks and writes a sharper hero in 45 seconds.",
    aiSummary: "Founder Roast evaluates startup positioning against live category leaders, catching vague buzzwords, unnamed audiences, and buried wedges—then delivering a copy-ready Before/After hero rewrite.",
    whatWeAudit: [
      "5-second clarity test on H1, subheadline, and opening section headings",
      "Direct headline comparison against your top 3 live competitors",
      "Detection of buried differentiators stuck below the fold",
      "Before/After rewritten hero (headline, subheadline, CTAs, 3 value props, proof & closing line)",
    ],
    commonTraps: [
      { title: "Category slogans over workflow outcomes", detail: "'The future of X' tells a buyer nothing about what painful task ends today." },
      { title: "Trying to talk to everyone at once", detail: "Refusing to name a specific buyer makes every buyer assume it wasn't built for them." },
      { title: "Copying enterprise incumbent copy", detail: "Stripe and Linear have massive brand equity—early startups cannot afford cryptic 3-word taglines." },
    ],
    faqs: [
      ["Want to test just your H1 headline first?", "Try our 100% free Headline Roaster & Buzzword Detector at /tools/headline-roaster."],
      ["How does this compare to Wynter message testing?", "Wynter costs $1,000+ and takes 48+ hours with human buyer panels. Founder Roast catches structural positioning flaws in 45 seconds starting free—see /vs/wynter-message-testing."],
      ["Will Founder Roast invent fake claims in the hero rewrite?", "Never. Any metric not verified on your site uses clear [bracketed placeholders] so you plug in your real numbers honestly."],
      ["Can it audit positioning against specific rivals?", "Yes—add up to 3 competitor domains in the form."],
    ],
    relatedGuideSlug: "above-the-fold-hero-formula",
  },
  {
    slug: "onboarding",
    name: "Homepage-to-Signup Flow Feedback",
    shortName: "Signup Flow",
    metaTitle: "Startup Signup Flow & CTA Feedback: Remove Conversion Friction Fast",
    metaDescription:
      "Diagnose why visitors read your homepage and leave before signing up. Instant AI feedback on CTA friction, demo gates, risk reversal, and unanswered buyer objections.",
    keywords: ["signup flow feedback", "landing page cta feedback", "reduce signup friction saas", "conversion funnel feedback"],
    publishedAt: "2026-12-02",
    heroHeading: "Find exactly why visitors read your page—and leave before clicking signup.",
    heroIntro: "Traffic is already hitting your hero, scrolling halfway down, and closing the tab. Get instant feedback on every friction wall sitting between curiosity and a completed signup.",
    aiSummary: "Founder Roast audits homepage-to-signup friction—identifying high-commitment CTA traps ('Book a demo'), missing interactive previews, absent risk-reversal micro-copy, and unanswered pre-signup buyer objections.",
    whatWeAudit: [
      "Primary & secondary CTA copy strength and friction vs. live competitors",
      "Absence of interactive demos, sandboxes, or zero-signup previews",
      "Risk-reversal signals ('No credit card', 'Cancel anytime', '2-min setup')",
      "Top 4 unanswered buyer objections blocking clicks right before signup",
    ],
    commonTraps: [
      { title: "Gating self-serve buyers behind a 30-minute sales call", detail: "Individual champions leave straight to PLG rivals when forced onto Calendly." },
      { title: "Competing CTAs fighting for attention", detail: "Four equally loud buttons in the hero create decision paralysis." },
      { title: "Leaving security or setup fears unanswered", detail: "Buyers hesitate at the signup button when they don't know if setup takes 2 minutes or 2 weeks." },
    ],
    faqs: [
      ["Can I test just my main CTA button first?", "Yes—use our free CTA Button Grader at /tools/cta-grader for an instant friction score and swaps."],
      ["Does Founder Roast compare my CTA against my competitors' CTAs?", "Yes—your primary CTA appears right beside live competitors' CTAs in the free Page vs page table."],
      ["What are 'Unanswered Objections' in the full report?", "The 4 most likely skeptical doubts stopping a buyer from signing up—each paired with drop-in copy you can paste right next to your CTA."],
      ["Does this require installing any analytics snippet?", "No—zero code install, completely URL-based."],
    ],
    relatedGuideSlug: "landing-page-roast-checklist",
  },
];

export const LAUNCH_CHECKLISTS: LaunchChecklistData[] = [
  {
    slug: "product-hunt",
    name: "Product Hunt Launch Checklist",
    shortName: "Product Hunt",
    badge: "Interactive Launch Checklist",
    metaTitle: "Product Hunt Launch Checklist (2026): 18-Step Interactive Founder Playbook",
    metaDescription:
      "Complete interactive Product Hunt launch checklist for startup founders: pre-launch landing page roast, teaser assets, maker comment, launch-day timing, and conversion checks.",
    keywords: [
      "product hunt launch checklist",
      "how to launch on product hunt",
      "product hunt pre launch checklist",
      "product hunt launch preparation",
      "product hunt landing page checklist",
    ],
    publishedAt: "2026-12-02",
    heroHeading: "The interactive Product Hunt launch checklist (built to actually convert traffic).",
    heroIntro:
      "Ranking #1 on Product Hunt means nothing if 3,000 curious visitors bounce off a confusing headline in 5 seconds. Check off every pre-launch, asset, and launch-day item below—progress saves automatically in your browser.",
    aiSummary:
      "A complete 18-step Product Hunt launch checklist organized into 3 phases: 72-Hour Landing Page & Conversion Prep, Product Hunt Listing & Assets, and Launch Day Execution (starting at 12:01 AM PT). Run a 45-second Founder Roast on your URL before launch to clear messaging, pricing, and OG-card leaks first.",
    groups: [
      {
        phase: "Phase 1 · Landing Page & Conversion Readiness (T-72h)",
        items: [
          { id: "ph-roast", task: "Run an AI landing page roast on your live URL and clear Blind Spots #1–#3", why: "Product Hunt visitors are harsh, fast scanners—fix vague H1s and missing proof before traffic hits." },
          { id: "ph-5sec", task: "Pass the 5-second hero test: name the buyer, core job, and concrete outcome in H1 + subhead", why: "Vague slogans like 'AI workspace for teams' kill upvote-to-signup conversion immediately." },
          { id: "ph-cta", task: "Offer a zero-friction trial, free tier, or ungated interactive sandbox right above the fold", why: "PH visitors hate 'Book a demo' walls—let them experience magic in under 60 seconds." },
          { id: "ph-mobile", task: "Verify mobile layout, button contrast, and zero horizontal overflow on 390px screens", why: "Over 40% of launch-day clicks from X, Slack, and newsletters happen on mobile." },
          { id: "ph-og", task: "Verify 1200×630 Open Graph card, Twitter card, and real 96×96 PNG favicon", why: "Broken link previews tank shares across X, LinkedIn, and Discord communities." },
          { id: "ph-analytics", task: "Verify analytics events (signup, core action, pricing_click, upgrade) fire cleanly", why: "Measure which launch channels drive real paying users, not just vanity pageviews." },
        ],
      },
      {
        phase: "Phase 2 · Product Hunt Listing & Assets (T-48h)",
        items: [
          { id: "ph-tagline", task: "Write a punchy <60-character tagline naming the concrete benefit (no buzzwords)", why: "Your tagline sits right beside the upvote button on the homepage feed." },
          { id: "ph-gallery", task: "Prepare 4–5 crisp 1270×760 gallery slides + a 45–60s mute-friendly product demo video", why: "Slide #1 should communicate the core transformation at a glance without tiny unreadable UI." },
          { id: "ph-maker", task: "Draft your Maker First Comment: origin story, who it's for, honest limitations, and special offer", why: "Authentic founder stories spark real comments, which weight heavily in PH ranking." },
          { id: "ph-teaser", task: "Publish your Product Hunt Coming Soon teaser page at least 7 days ahead", why: "Early 'Notify me' subscribers get automatic launch-morning emails from Product Hunt." },
          { id: "ph-offer", task: "Create an optional Product Hunt launch discount or bonus credit clearly visible on-site", why: "Turns curious browsers into same-day paying customers." },
          { id: "ph-checkout", task: "Test signup, onboarding email delivery, and live payment checkout end-to-end", why: "A broken webhook or email bounce on launch morning costs irreversible revenue." },
        ],
      },
      {
        phase: "Phase 3 · Launch Day Execution (12:01 AM PT)",
        items: [
          { id: "ph-schedule", task: "Schedule launch cleanly at 12:01 AM Pacific Time for the full 24-hour window", why: "Launching late forfeits crucial early momentum in the daily leaderboard." },
          { id: "ph-comment-live", task: "Post your Maker First Comment within 2 minutes of going live", why: "Sets the conversation tone for the very first wave of reviewers." },
          { id: "ph-reply", task: "Reply thoughtfully to every single comment within 15 minutes (answer competitor questions honestly)", why: "Active makers build trust and encourage deeper discussion threads." },
          { id: "ph-distribute", task: "Share honest launch posts across X, LinkedIn, your email list, and relevant founder communities", why: "Ask for genuine feedback and testing—never beg for raw upvotes (which triggers PH spam filters)." },
          { id: "ph-objections", task: "Keep crisp answers ready for 'How is this different from [top competitor]?'", why: "Your Founder Roast competitor teardown gives you exact, fair differentiation angles." },
          { id: "ph-followup", task: "Send a 48-hour follow-up email to launch signups asking what almost stopped them", why: "Captures goldmine feedback and converts stalled trials." },
        ],
      },
    ],
    faqs: [
      ["How early should I start preparing for a Product Hunt launch?", "Start teaser & audience prep 1–2 weeks out, and run your final landing page roast + conversion audit at least 48–72 hours before launch so you have calm time to fix blind spots."],
      ["Does asking for upvotes violate Product Hunt rules?", "Yes—always invite supporters to check out the product, try it, and leave honest feedback rather than asking directly for upvotes."],
      ["Should I add a Product Hunt welcome banner on my homepage?", "Only if it's subtle and adds real value (like a PH launch discount) without pushing your H1 and CTA below the fold."],
      ["How does Founder Roast help before launching on Product Hunt?", "In 45 seconds it exposes your #1 landing page blind spot, benchmarks you against live rivals, checks pricing clarity, and gives you a copy-ready hero rewrite so launch-day clicks actually convert."],
    ],
    relatedGuideSlug: "landing-page-roast-checklist",
  },
  {
    slug: "hacker-news",
    name: "Show HN / Hacker News Launch Checklist",
    shortName: "Show HN",
    badge: "Interactive Launch Checklist",
    metaTitle: "Show HN Launch Checklist: How to Survive & Win Hacker News (2026)",
    metaDescription:
      "Interactive Show HN launch checklist for technical founders. Cut marketing fluff, prepare technical architecture notes, handle HN traffic spikes, and convert developers.",
    keywords: ["show hn launch checklist", "hacker news launch checklist", "how to launch on hacker news", "developer tool launch checklist"],
    publishedAt: "2026-12-02",
    heroHeading: "The Show HN launch checklist: survive Hacker News scrutiny and win devs.",
    heroIntro:
      "Hacker News can send 20,000 high-IQ engineers to your site in four hours—or ruthlessly roast marketing fluff in two minutes. Use this interactive checklist to earn respect and real signups.",
    aiSummary:
      "A 12-step Show HN launch checklist focusing on anti-hype copy, instant zero-signup demos, transparent technical architecture, traffic-spike resilience, and honest competitor tradeoffs.",
    groups: [
      {
        phase: "Phase 1 · Anti-Fluff Page & Demo Prep",
        items: [
          { id: "hn-fluff", task: "Strip every marketing buzzword ('revolutionary', 'AI-powered magic') from your H1 & subhead", why: "HN commenters immediately flag hollow hype and ignore the product." },
          { id: "hn-demo", task: "Provide a zero-login live demo, public sample output, or instant code snippet above the fold", why: "Engineers refuse to create an account just to see what your tool outputs." },
          { id: "hn-pricing", task: "Publish crystal-clear pricing and data-privacy / open-source details transparently", why: "Hidden pricing or vague privacy policies dominate critical HN threads." },
          { id: "hn-scale", task: "Cache static pages / add rate limits so a 500-concurrent-user HN hug won't crash your server or drain API credits", why: "A crashed landing page kills front-page momentum instantly." },
        ],
      },
      {
        phase: "Phase 2 · Show HN Post & Comment Craft",
        items: [
          { id: "hn-title", task: "Format title strictly: 'Show HN: [Name] – [plain factual description under 80 chars]'", why: "Factual titles outperform clever slogans on HN every time." },
          { id: "hn-comment", task: "Write a deeply technical first comment explaining WHY you built it, architecture choices, and real limitations", why: "Honest engineering context invites constructive discussion instead of cynicism." },
          { id: "hn-rivals", task: "Preemptively explain how you differ from open-source and incumbent alternatives", why: "Every Show HN gets 'Why not just use X?' within 10 minutes." },
          { id: "hn-roast", task: "Run Founder Roast beforehand to catch obvious positioning and security-proof blind spots", why: "Catch easy critiques privately in 45 seconds instead of publicly on the HN front page." },
        ],
      },
      {
        phase: "Phase 3 · Thread Engagement",
        items: [
          { id: "hn-humble", task: "Respond calmly and non-defensively to harsh critiques—ship small bug fixes live during the thread", why: "Founders who ship a user-requested fix in 20 minutes win massive HN goodwill." },
          { id: "hn-no-vote", task: "Never share direct upvote links or form voting rings", why: "HN's voting-ring detector automatically penalizes coordinated upvotes." },
          { id: "hn-capture", task: "Offer a low-friction newsletter, GitHub star link, or self-serve trial for curious engineers", why: "Captures developers who like the idea even if they don't need it today." },
          { id: "hn-retro", task: "Log every recurring technical objection into your homepage FAQ the next day", why: "HN threads are the best free objection-discovery session on the internet." },
        ],
      },
    ],
    faqs: [
      ["What is the fastest way to fail a Show HN launch?", "Requiring signup + credit card before showing any output, using buzzword-heavy marketing copy, or getting defensive in comments."],
      ["Does Show HN convert to paying customers?", "Yes—especially for developer tools, infra, B2B technical SaaS, and transparent one-time founder tools."],
      ["Should I link directly to my homepage or a blog post?", "Show HN requires a playable/usable thing people can try—link cleanly to your fast homepage or live demo URL."],
      ["How can I test if my page has marketing fluff before posting?", "Run our free Headline Roaster (/tools/headline-roaster) or full 45-second Founder Roast right now."],
    ],
    relatedGuideSlug: "above-the-fold-hero-formula",
  },
  {
    slug: "saas-launch",
    name: "SaaS Public Launch Checklist",
    shortName: "SaaS Launch",
    badge: "Interactive Launch Checklist",
    metaTitle: "SaaS Launch Checklist (2026): Conversion, Pricing, SEO & Analytics",
    metaDescription:
      "End-to-end interactive SaaS launch checklist covering landing page conversion, /pricing clarity, technical SEO, billing QA, and launch analytics tracking.",
    keywords: ["saas launch checklist", "b2b saas launch checklist", "software launch preparation checklist", "launch a saas product checklist"],
    publishedAt: "2026-12-02",
    heroHeading: "The complete SaaS launch checklist: conversion, billing, SEO & analytics.",
    heroIntro: "Shipping the app is half the launch. Use this interactive 12-point SaaS launch checklist to verify your funnel, pricing page, SEO tags, and payment flow before opening the floodgates.",
    aiSummary: "A 12-point SaaS public launch checklist verifying homepage clarity, transparent pricing tiers, live billing webhooks, technical Google SEO foundations, and core analytics events.",
    groups: [
      {
        phase: "Phase 1 · Conversion Funnel & Pricing",
        items: [
          { id: "saas-roast", task: "Audit homepage + /pricing + /features with Founder Roast and resolve top 3 blind spots", why: "Plugs conversion leaks before your first paid or organic visitors arrive." },
          { id: "saas-pricing", task: "Verify /pricing has 3–4 clear tiers, annual/monthly toggle, risk reversal, and pricing FAQ", why: "Unclear pricing is the #1 silent checkout killer in self-serve SaaS." },
          { id: "saas-proof", task: "Place early beta quotes, concrete stats, or founder credibility right near the primary CTA", why: "Eliminates 'is this real?' hesitation for cold visitors." },
          { id: "saas-billing", task: "Run a real $1 / test-card checkout, webhook delivery, receipt email, and refund test", why: "Broken billing webhooks silently drop your first paying customers." },
        ],
      },
      {
        phase: "Phase 2 · Technical SEO & Discovery",
        items: [
          { id: "saas-seo", task: "Confirm sitemap.xml, robots.txt, canonical URLs, unique titles/descriptions, and JSON-LD", why: "Gets Google indexing cleanly from day one." },
          { id: "saas-favicon", task: "Serve a real 48px/96px PNG favicon and 1200×630 Open Graph cards on all key pages", why: "Boosts Google SERP and social share click-through rates." },
          { id: "saas-gsc", task: "Verify domain in Google Search Console and submit sitemap.xml immediately after deploy", why: "Accelerates initial crawl and lets you catch indexing issues early." },
          { id: "saas-speed", task: "Verify mobile Core Web Vitals (fast LCP, zero CLS image dimensions, lazy-loaded below-fold assets)", why: "Speed protects both Google rankings and mobile conversion." },
        ],
      },
      {
        phase: "Phase 3 · Tracking & Post-Launch Loop",
        items: [
          { id: "saas-events", task: "Track signup, core activation, pricing_click, and upgrade events in analytics", why: "Shows exactly where funnel drop-off happens in week one." },
          { id: "saas-legal", task: "Publish plain-English /terms (with refund policy), /privacy, and a real reply-to support email", why: "Required by payment processors and scrutinized by B2B buyers." },
          { id: "saas-vs", task: "Publish at least 2 honest '/vs/' comparison pages targeting your top incumbents", why: "Captures bottom-of-funnel organic searchers ready to switch." },
          { id: "saas-recheck", task: "Run a Fix Check after week-one tweaks to confirm every initial roast issue is resolved", why: "Keeps your conversion baseline sharp as you iterate." },
        ],
      },
    ],
    faqs: [
      ["Should I wait until SEO pages are done before launching my SaaS?", "Launch your core product + clean technical SEO (sitemap, canonicals, OG, Search Console) on day one, then layer comparison pages and guides weekly."],
      ["What analytics events matter most on launch week?", "Signup, core product activation (e.g. generate_roast), pricing_click, and upgrade/checkout completion."],
      ["How do I check my SaaS pricing page quickly?", "Run our free 12-point Pricing Page Audit Calculator at /tools/pricing-page-audit and follow up with a full URL roast."],
      ["Does my checklist progress save?", "Yes—every checkbox saves automatically in your browser's localStorage."],
    ],
    relatedGuideSlug: "saas-pricing-page-mistakes",
  },
  {
    slug: "beta-launch",
    name: "Private Beta & Waitlist Launch Checklist",
    shortName: "Beta & Waitlist",
    badge: "Interactive Launch Checklist",
    metaTitle: "Beta & Waitlist Launch Checklist: Turn Early Signups Into Paying Users",
    metaDescription:
      "Interactive beta & waitlist launch checklist for pre-seed founders. Validate demand honestly, avoid dead waitlists, and convert early testers into paid champions.",
    keywords: ["beta launch checklist", "startup waitlist checklist", "pre launch waitlist guide", "private beta launch prep"],
    publishedAt: "2026-12-02",
    heroHeading: "The beta & waitlist launch checklist: attract real buyers, not dead emails.",
    heroIntro: "Most startup waitlists collect 400 curious emails that never open the launch announcement. Use this 9-step checklist to build a sharp, high-intent beta launch.",
    aiSummary: "A 9-step private beta and waitlist launch checklist designed to turn pre-launch pages into qualified customer pipelines through visual mockups, price anchoring, and fast onboarding loops.",
    groups: [
      {
        phase: "Phase 1 · High-Intent Waitlist Page",
        items: [
          { id: "beta-wedge", task: "State the exact painful job and target buyer in H1 (never 'Something big is coming')", why: "Mysterious waitlists only work for famous founders—everyone else gets 0.5% conversion." },
          { id: "beta-visual", task: "Show a real UI screenshot, clickable prototype, or 20-second demo GIF above the fold", why: "Visual proof proves the product is real and qualifies genuine buyers." },
          { id: "beta-price", task: "Include an honest founding-member price or expected pricing tier", why: "Filters out freebie collectors and validates real willingness to pay early." },
        ],
      },
      {
        phase: "Phase 2 · Qualification & Follow-Up",
        items: [
          { id: "beta-question", task: "Ask 1 optional post-signup question ('What tool do you use for this today?')", why: "Gives you goldmine positioning language and direct competitor intel." },
          { id: "beta-confirm", task: "Send an immediate plain-text founder welcome email from a real reply-to address", why: "Starts 1-on-1 conversations with your first 20 design partners." },
          { id: "beta-roast", task: "Run Founder Roast on your waitlist URL to spot positioning & competitor blind spots", why: "Validates your market wedge before writing another sprint of code." },
        ],
      },
      {
        phase: "Phase 3 · Converting Beta Testers",
        items: [
          { id: "beta-cohort", task: "Onboard in small batches of 5–10 users and watch where they hesitate", why: "Fixes onboarding confusion before inviting the whole list." },
          { id: "beta-quotes", task: "Ask your happiest 3 beta users for a 1-sentence quantified quote with name & role", why: "Gives you authentic social proof ready for your public launch day." },
          { id: "beta-upgrade", task: "Transition beta cohorts onto a clear Founding Plan before public launch", why: "Proves true retention and funds public-launch distribution." },
        ],
      },
    ],
    faqs: [
      ["Can Founder Roast audit a 1-page pre-launch waitlist?", "Yes—see our Pre-Launch Waitlists playbook (/for/pre-launch-waitlists) and paste your waitlist URL right now."],
      ["How many waitlist emails do I need before launching?", "20 engaged testers who actually reply to your emails beat 2,000 cold giveaway signups."],
      ["Should I use double opt-in or a 1-field email box?", "Keep the hero form to a single email field (zero friction), then ask 1 optional qualifying question on the thank-you state."],
      ["Is it too early to mention pricing on a waitlist?", "Not at all—an 'Early access founding price' line dramatically raises lead quality."],
    ],
    relatedGuideSlug: "startup-positioning-test",
  },
  {
    slug: "indie-hacker",
    name: "Indie Hacker / Solo Founder Launch Checklist",
    shortName: "Indie Hacker",
    badge: "Interactive Launch Checklist",
    metaTitle: "Indie Hacker Launch Checklist: Ship & Get First Paying Customers Fast",
    metaDescription:
      "No-fluff interactive launch checklist for solo founders and indie hackers. Skip bloated marketing playbooks—focus on clarity, checkout, distribution, and first revenue.",
    keywords: ["indie hacker launch checklist", "solo founder launch checklist", "micro saas launch checklist", "ship startup fast checklist"],
    publishedAt: "2026-12-02",
    heroHeading: "The lean indie hacker launch checklist: ship fast, convert day one.",
    heroIntro: "Solo founders don't have a 6-person marketing team. This 9-step checklist cuts every low-ROI vanity task and focuses strictly on what brings your first 50 paying users.",
    aiSummary: "A streamlined 9-step launch checklist for solo founders and micro-SaaS builders focused on 5-second positioning, simple one-time or clear monthly pricing, real-world distribution, and zero-bloat SEO.",
    groups: [
      {
        phase: "Phase 1 · 1-Hour Conversion Polish",
        items: [
          { id: "ih-roast", task: "Run a 45-second Founder Roast and fix the top 3 blind spots before announcing", why: "Fastest possible ROI for a solo builder with zero marketing team." },
          { id: "ih-hero", task: "Ensure H1 + visual + CTA fit cleanly above the fold on laptop and mobile", why: "Solo-built sites often bury the actual product below giant spacing." },
          { id: "ih-offer", task: "Make pricing dead simple (one clear tier or 2-tier card + clear 7-day guarantee)", why: "Removes overthinking and accelerates impulse founder purchases." },
        ],
      },
      {
        phase: "Phase 2 · Payment & Trust Basics",
        items: [
          { id: "ih-face", task: "Put your real name/X handle and support email on the site", why: "People happily buy from real indie makers—anonymous sites feel sketchy." },
          { id: "ih-pay", task: "Test live checkout end-to-end on a real card or sandbox before tweeting", why: "Nothing stings more than launch traffic hitting a 500 checkout error." },
          { id: "ih-og", task: "Check your X/Twitter summary_large_image preview card", why: "Most indie hacker launches get their first wave straight from X and Reddit." },
        ],
      },
      {
        phase: "Phase 3 · Repeatable Distribution",
        items: [
          { id: "ih-channels", task: "Ship launch posts tailored to 3 channels (X build-in-public thread, 1–2 relevant subreddits, Product Hunt / Show HN)", why: "Tailoring tone per community 5× outperforms copy-pasting the same promo." },
          { id: "ih-free-tool", task: "Build 1 small free micro-tool or interactive sample related to your niche", why: "Free tools earn organic backlinks and daily Google traffic passively." },
          { id: "ih-glowup", task: "Share a real before/after improvement story on X after shipping user feedback", why: "Founders love concrete build-in-public progress posts." },
        ],
      },
    ],
    faqs: [
      ["What converts best for micro-SaaS and indie hacker products?", "Crystal-clear niche focus, real founder transparency, a frictionless free preview or sample, and straightforward pricing."],
      ["Should indie hackers care about Google SEO on day one?", "Yes—clean metadata, sitemap, PNG favicon, and 2–3 high-intent pages take an afternoon and compound every month while you build."],
      ["See more tips for indie hackers?", "Check out our dedicated Indie Hackers Landing Page Audit playbook at /for/indie-hackers."],
      ["Can I get a free roast right now?", "Yes—paste your URL in the form above for a free score and Blind Spot #1 in 45 seconds."],
    ],
    relatedGuideSlug: "social-proof-without-big-logos",
  },
  {
    slug: "paid-ads",
    name: "Pre-Paid-Ads Landing Page Readiness Checklist",
    shortName: "Paid Ads Readiness",
    badge: "Interactive Launch Checklist",
    metaTitle: "Pre-Paid-Ads Landing Page Checklist: Stop Burning Google & Meta Ad Spend",
    metaDescription:
      "Interactive 9-step landing page readiness checklist before turning on Google Ads, LinkedIn Ads, or Meta Ads. Maximize ROAS, message match, speed, and conversion rate.",
    keywords: ["paid ads landing page checklist", "google ads landing page audit checklist", "ppc landing page optimization checklist", "meta ads landing page readiness"],
    publishedAt: "2026-12-02",
    heroHeading: "Don't turn on paid ads until your landing page passes these 9 checks.",
    heroIntro: "At $4–$15 per click on Google or LinkedIn Ads, a leaky landing page burns thousands of dollars in days. Run this interactive readiness check before activating your first campaign.",
    aiSummary: "A 9-step pre-paid-ads landing page checklist covering strict ad-to-H1 message match, single-CTA focus, mobile speed, instant trust proof, conversion event verification, and competitive price anchoring.",
    groups: [
      {
        phase: "Phase 1 · Message Match & Focus",
        items: [
          { id: "ads-match", task: "Mirror your exact ad headline promise word-for-word in the landing page H1", why: "Message mismatch causes 70% of paid clickers to hit Back in 3 seconds." },
          { id: "ads-cta", task: "Commit to ONE primary conversion action above the fold (remove distracting nav detours)", why: "Every extra exit link leaks paid traffic you just bought." },
          { id: "ads-roast", task: "Run Founder Roast on the destination URL and aim for 80+/100 before spending", why: "Fixing a 55/100 page to 85/100 cuts effective CPA dramatically." },
        ],
      },
      {
        phase: "Phase 2 · Speed, Mobile & Trust",
        items: [
          { id: "ads-mobile", task: "Verify H1, key visual, and CTA all render above the fold on mobile in under 2 seconds", why: "Slow mobile LCP inflates CPCs (lower Quality Score) and tanks conversion." },
          { id: "ads-proof", task: "Place specific customer quotes or hard ROI numbers directly beside the primary CTA", why: "Cold paid traffic has zero brand familiarity—trust must be earned immediately." },
          { id: "ads-price", task: "Eliminate pricing surprises (show clear starting tier or risk-free trial upfront)", why: "Clickers who feel baited bounce and never return." },
        ],
      },
      {
        phase: "Phase 3 · Attribution & Guardrails",
        items: [
          { id: "ads-pixel", task: "Confirm UTM parameters and conversion events (signup, pricing_click, upgrade) fire accurately", why: "Ad algorithms optimize blindly without verified conversion feedback." },
          { id: "ads-objections", task: "Include a tight 4-question FAQ right above the bottom CTA answering setup, security, and refund doubts", why: "Catches last-minute hesitation from high-intent searchers." },
          { id: "ads-cap", task: "Set strict daily budget caps for week one while validating landing-page conversion rate", why: "Protects runway while you test headline and offer variants." },
        ],
      },
    ],
    faqs: [
      ["Should I send Google Ads to my homepage or a dedicated landing page?", "For high-intent keywords, dedicated landing pages (like /for/saas-landing-pages or /vs/cro-agency) match search intent tightly and usually beat a broad homepage by 30–80%."],
      ["How does landing page quality affect Google Ads CPC?", "Google Ads Quality Score factors in Landing Page Experience (relevance, speed, transparency)—a sharper page literally lowers what you pay per click."],
      ["Can Founder Roast audit a dedicated PPC landing page subpath?", "Yes—paste the full URL (including subpath) to get a targeted teardown."],
      ["How long does the roast take?", "About 45 seconds with no signup required."],
    ],
    relatedGuideSlug: "competitor-comparison-pages",
  },
];

export function getIndustryRoast(slug: string): IndustryRoastData | undefined {
  return INDUSTRY_ROASTS.find((i) => i.slug === slug);
}

export function getFeedbackCategory(slug: string): FeedbackCategoryData | undefined {
  return FEEDBACK_CATEGORIES.find((c) => c.slug === slug);
}

export function getLaunchChecklist(slug: string): LaunchChecklistData | undefined {
  return LAUNCH_CHECKLISTS.find((l) => l.slug === slug);
}
