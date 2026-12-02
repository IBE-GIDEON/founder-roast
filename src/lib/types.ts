export type ScoreKey = "design" | "trust" | "positioning" | "revenue";

export const SCORE_META: Record<ScoreKey, { label: string; blurb: string; weight: number }> = {
  design: {
    label: "Design",
    blurb: "Hierarchy, readability, visual polish and how fast the page feels.",
    weight: 0.2,
  },
  trust: {
    label: "Trust",
    blurb: "Proof, credibility signals, transparency and the reasons to believe you.",
    weight: 0.25,
  },
  positioning: {
    label: "Positioning",
    blurb: "Who it is for, what it does and why it beats the alternative, in five seconds.",
    weight: 0.3,
  },
  revenue: {
    label: "Revenue potential",
    blurb: "Pricing clarity, CTA strength, conversion path and willingness to pay.",
    weight: 0.25,
  },
};

export const SCORE_KEYS = Object.keys(SCORE_META) as ScoreKey[];

export interface SubScore {
  score: number;
  /** Sharp 4-7 word micro-diagnosis shown above the fold. */
  hook?: string;
  summary: string;
  issues: string[];
  fixes: string[];
}

export interface GrowthIdea {
  title: string;
  detail: string;
  impact: "high" | "medium" | "low";
  effort: "low" | "medium" | "high";
}

export interface Rewrite {
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  valueProps: { title: string; body: string }[];
  proofLine: string;
  closingLine: string;
}

/** One line of the live "what we checked" log. Stored with the report as proof of work. */
export interface TraceLine {
  text: string;
  detail?: string;
  level: "ok" | "warn" | "info";
}

/** Facts read straight off a homepage, used for the page-vs-page matrix. */
export interface PageSignals {
  pricing: string[];
  hasPricingPage: boolean;
  freeOffer: boolean;
  proof: number;
  primaryCta: string;
}

/** A competitor we identified and actually read. */
export interface Competitor {
  name: string;
  domain: string;
  logo: string;
  headline: string;
  description: string;
  signals?: PageSignals;
  /** Paths actually read live from this competitor (e.g. ["/", "/pricing", "/features"]). */
  pagesRead?: string[];
  /** True when the competitor linked a pricing page that could not be read cleanly. */
  pricingUnreadable?: boolean;
}

/** Real user complaint mined from external communities (Reddit, HN, G2). */
export interface UserComplaint {
  complaint: string;
  sourceUrl?: string;
}

/** Paid: how you stack up against one competitor. */
export interface CompetitorInsight {
  domain: string;
  whyWinning?: string;
  theyDoBetter: string;
  youDoBetter: string;
  steal: string;
  userComplaints?: UserComplaint[];
}

/** Paid: the business itself, not just the page. */
export interface IdeaRoast {
  score: number;
  verdict: string;
  summary: string;
  problem: string;
  timing: string;
  money: string;
  moat: string;
  distribution: string;
  hardQuestion: string;
  risks: string[];
}

/** Paid: what the product does vs what competitors offer. */
export interface FeatureMap {
  yours: string[];
  gaps: { feature: string; who: string[]; why: string; competitorEvidence?: string }[];
  unique: string[];
}

/** Paid: startups in the same space that didn't make it, and the lesson. */
export interface FailedStartup {
  name: string;
  years: string;
  what: string;
  whyFailed: string;
  lesson: string;
}

/** Paid fallback when no confirmed dead startups exist: concrete failure patterns in this category. */
export interface CategoryTrap {
  pattern: string;
  whyItKills: string;
  howToAvoid: string;
}

/** The "how did I miss that?" findings. Free view shows the first one in full; the rest are paid. */
export interface BlindSpot {
  title: string;
  evidence: string;
  fix: string;
}

/** Paid: a realistic buyer objection the page fails to answer, plus ready-to-paste copy to neutralize it. */
export interface BuyerObjection {
  objection: string;
  whyTheyThinkIt: string;
  suggestedCopy: string;
}

/** Facts pulled from the crawl. Safe to show publicly. */
export interface SiteSummary {
  title: string;
  description: string;
  favicon: string | null;
  xHandle: string | null;
  pagesCrawled: string[];
  heroH1?: string;
  heroSubheadline?: string;
  primaryCta?: string;
}

/** Compact snapshot of the site at initial roast time, used for before-vs-after Fix Checks. */
export interface BaselineSnapshot {
  h1: string[];
  metaDescription: string;
  ctas: string[];
  prices: string[];
  testimonialSignals: number;
  logoImages: number;
  hasPrivacy: boolean;
  hasTerms: boolean;
  hasContact: boolean;
  ogImage: boolean;
  viewport: boolean;
  imagesMissingAlt: number;
  bytes: number;
}

/** Captured above-the-fold hero screenshots (desktop 1440x900 & mobile 390x844). */
export interface Screenshots {
  desktopUrl?: string;
  mobileUrl?: string;
}

/** Paid: findings from visually inspecting the rendered desktop & mobile hero screenshots. */
export interface VisualAudit {
  aboveFoldVerdict: string;
  ctaVisibleWithoutScroll: boolean;
  mobileIssues: string[];
  visualFixes: string[];
}

export interface Report {
  id: string;
  url: string;
  domain: string;
  createdAt: string;
  /** "ai" = real Groq analysis, "demo" = heuristic fallback used when no Groq key is configured in development. */
  mode: "ai" | "demo";
  company: string;
  oneLiner: string;
  verdict: string;
  roast: string;
  overall: number;
  scores: Record<ScoreKey, SubScore>;
  growth: GrowthIdea[];
  rewrite: Rewrite;
  site: SiteSummary;
  category: string;
  competitors: Competitor[];
  comparison: CompetitorInsight[];
  blindSpots: BlindSpot[];
  trace: TraceLine[];
  /** The startup's own page signals, the first row of the page-vs-page matrix. */
  selfSignals?: PageSignals;
  idea?: IdeaRoast | null;
  features?: FeatureMap | null;
  graveyard?: FailedStartup[];
  categoryTraps?: CategoryTrap[];
  objections?: BuyerObjection[];
  screenshots?: Screenshots;
  visualAudit?: VisualAudit | null;
  baseline?: BaselineSnapshot;
}

export interface ScoreHook {
  score: number;
  hook: string;
}

export interface FreeScores {
  idea: ScoreHook | null;
  design: ScoreHook;
  trust: ScoreHook;
  positioning: ScoreHook;
  revenue: ScoreHook;
}

/** What an unpaid visitor is allowed to receive. Nothing from the paid sections leaves the server. */
export type FreeReport = Pick<
  Report,
  | "id"
  | "url"
  | "domain"
  | "createdAt"
  | "mode"
  | "company"
  | "oneLiner"
  | "verdict"
  | "roast"
  | "overall"
  | "site"
  | "category"
  | "competitors"
  | "trace"
  | "selfSignals"
  | "screenshots"
> & {
  freeScores: FreeScores;
  firstBlindSpot: BlindSpot | null;
  blindSpotCount: number;
  firstComparison: CompetitorInsight | null;
  ideaPreview: { verdict: string; hardQuestion: string } | null;
  /** Counts only, so the free view can say what's inside without giving it away. */
  teasers: { hasIdea: boolean; gaps: number; graveyard: number; traps: number; objections: number; hasVisualAudit?: boolean };
};

function fallbackHook(summary: string): string {
  const clean = (summary || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const clause = clean.split(/(?<=[.!?])\s+|[;—–]|\s+-\s+/)[0].replace(/[.!?]+$/, "").trim();
  if (clause.length <= 48) return clause;
  const comma = clause.split(",")[0].trim();
  if (comma.length >= 16 && comma.length <= 48) return comma;
  return clause.slice(0, 47).replace(/\s+\S*$/, "").replace(/[\s,;:–-]+$/, "") + "…";
}

function toScoreHook(s: SubScore): ScoreHook {
  return {
    score: s.score,
    hook: s.hook?.trim() || fallbackHook(s.summary),
  };
}

export function toFreeReport(r: Report): FreeReport {
  const firstCompDomain = r.competitors?.[0]?.domain;
  const firstComp =
    (firstCompDomain ? r.comparison?.find((x) => x.domain === firstCompDomain) : undefined) ?? r.comparison?.[0] ?? null;

  return {
    id: r.id,
    url: r.url,
    domain: r.domain,
    createdAt: r.createdAt,
    mode: r.mode,
    company: r.company,
    oneLiner: r.oneLiner,
    verdict: r.verdict,
    roast: r.roast,
    overall: r.overall,
    site: r.site,
    category: r.category ?? "",
    competitors: r.competitors ?? [],
    trace: r.trace ?? [],
    selfSignals: r.selfSignals,
    ...(r.screenshots && (r.screenshots.desktopUrl || r.screenshots.mobileUrl)
      ? {
          screenshots: {
            ...(r.screenshots.desktopUrl ? { desktopUrl: r.screenshots.desktopUrl } : {}),
            ...(r.screenshots.mobileUrl ? { mobileUrl: r.screenshots.mobileUrl } : {}),
          },
        }
      : {}),
    freeScores: {
      idea: r.idea ? { score: r.idea.score, hook: r.idea.verdict } : null,
      design: toScoreHook(r.scores.design),
      trust: toScoreHook(r.scores.trust),
      positioning: toScoreHook(r.scores.positioning),
      revenue: toScoreHook(r.scores.revenue),
    },
    firstBlindSpot: r.blindSpots?.[0]
      ? { title: r.blindSpots[0].title, evidence: r.blindSpots[0].evidence, fix: r.blindSpots[0].fix }
      : null,
    blindSpotCount: r.blindSpots?.length ?? 0,
    firstComparison: firstComp
      ? {
          domain: firstComp.domain,
          ...(firstComp.whyWinning ? { whyWinning: firstComp.whyWinning } : {}),
          theyDoBetter: firstComp.theyDoBetter,
          youDoBetter: firstComp.youDoBetter,
          steal: firstComp.steal,
          ...(firstComp.userComplaints?.length ? { userComplaints: firstComp.userComplaints } : {}),
        }
      : null,
    ideaPreview: r.idea ? { verdict: r.idea.verdict, hardQuestion: r.idea.hardQuestion } : null,
    teasers: {
      hasIdea: !!r.idea,
      gaps: r.features?.gaps.length ?? 0,
      graveyard: r.graveyard?.length ?? 0,
      traps: r.categoryTraps?.length ?? 0,
      objections: r.objections?.length ?? 0,
      hasVisualAudit: !!r.visualAudit,
    },
  };
}

export const logoFor = (domain: string) => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
