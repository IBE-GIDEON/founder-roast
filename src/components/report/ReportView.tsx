import Link from "next/link";
import {
  AlertTriangle,
  Boxes,
  Check,
  CheckCircle2,
  Columns3,
  Lightbulb,
  Minus,
  Skull,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Gauge,
  Info,
  LayoutDashboard,
  ListChecks,
  Lock,
  Monitor,
  PenLine,
  Rocket,
  ShieldAlert,
  Smartphone,
  Swords,
  XCircle,
} from "lucide-react";
import { Logo } from "@/components/Brand";
import { ScoreRing } from "@/components/ScoreRing";
import { formatPriceRange } from "@/lib/priceFormat";
import { scoreColor } from "@/lib/site";
import { SCORE_KEYS, SCORE_META, type FreeReport, type Report, type ScoreKey } from "@/lib/types";
import { EmailCapture } from "./EmailCapture";
import { RestoreAccess } from "./RestoreAccess";
import { RewriteCard } from "./RewriteCard";
import { CopyButton, ShareBar } from "./ShareBar";
import { UnlockButton } from "./UnlockButton";

type Props = {
  free: FreeReport;
  full: Report | null;
  price: string;
  /** What Paystack bills when it isn't dollars, e.g. "₦66,300". */
  charge?: string | null;
  shareUrl: string;
  tweet: string;
  cardUrl?: string;
  pdfUrl?: string;
  privateUrl?: string;
  notice?: React.ReactNode;
  /** Owner-only fix check panel. */
  fixCheck?: React.ReactNode;
  /** Set when the site passed its last fix check. */
  upToDateSince?: string;
  /** Latest Fix Check scores, used to show before → after score gains in Overview. */
  latestScore?: { overall: number; scores: Record<ScoreKey, number>; date: string };
};

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, paid: false },
  { id: "blind-spots", label: "Blind spots", icon: Eye, paid: true },
  { id: "idea", label: "The idea", icon: Lightbulb, paid: true },
  { id: "competitors", label: "Competitors", icon: Swords, paid: true },
  { id: "page-vs-page", label: "Page vs page", icon: Columns3, paid: false },
  { id: "features", label: "Features", icon: Boxes, paid: true },
  { id: "graveyard", label: "Graveyard", icon: Skull, paid: true },
  { id: "scores", label: "Scores", icon: Gauge, paid: true },
  { id: "objections", label: "Buyer objections", icon: ShieldAlert, paid: true },
  { id: "growth", label: "Growth plan", icon: Rocket, paid: true },
  { id: "rewrite", label: "Rewrite", icon: PenLine, paid: true },
  { id: "checks", label: "What we checked", icon: ListChecks, paid: false },
];

const impactStyle = {
  high: "bg-[#fef3f2] text-[#b42318] ring-[#fecdca]",
  medium: "bg-[#eff8ff] text-[#175cd3] ring-[#b2ddff]",
  low: "bg-[#f2f4f7] text-[#344054] ring-[#e4e7ec]",
} as const;

function complaintSource(rawUrl?: string): { href: string; label: string } | null {
  if (!rawUrl) return null;
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    const label =
      host === "reddit.com" || host.endsWith(".reddit.com")
        ? "Reddit"
        : host === "news.ycombinator.com"
          ? "HN"
          : host === "g2.com" || host.endsWith(".g2.com")
            ? "G2"
            : host;
    return { href: u.toString(), label };
  } catch {
    return null;
  }
}

function SectionHead({ id, title, meta, locked }: { id: string; title: string; meta?: string; locked?: boolean }) {
  return (
    <div id={id} className="flex scroll-mt-20 items-end justify-between gap-4 pb-3">
      <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">{title}</h2>
      {(meta || locked) && (
        <span className="flex items-center gap-1.5 text-[12.5px] text-muted">
          {locked && <Lock size={12} aria-hidden="true" />}
          {meta}
        </span>
      )}
    </div>
  );
}

/** Compact, low-friction preview of paid content. Contains no real report data. */
function Locked({
  id,
  price,
  charge,
  title,
  detail,
  inline = false,
}: {
  id: string;
  price: string;
  charge?: string | null;
  title: string;
  detail?: string;
  /** True when rendered as a footer inside an existing bordered card. */
  inline?: boolean;
}) {
  return (
    <div
      className={
        inline
          ? "flex flex-col items-start justify-between gap-2.5 bg-[#fafbfc] px-5 py-3.5 sm:flex-row sm:items-center"
          : "flex flex-col items-start justify-between gap-3 rounded-lg border border-line bg-white px-5 py-4 sm:flex-row sm:items-center"
      }
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <Lock size={14} className="mt-[3px] shrink-0 text-faint" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-[13.5px] font-medium text-ink">
            {title}
            <span className="font-normal text-faint"> · Included in full report</span>
          </p>
          {detail && <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{detail}</p>}
        </div>
      </div>
      <UnlockButton id={id} price={price} charge={charge} variant="link" label="Unlock →" />
    </div>
  );
}

export function ReportView({ free, full, price, charge, shareUrl, tweet, cardUrl, pdfUrl, privateUrl, notice, fixCheck, upToDateSince, latestScore }: Props) {
  const unlocked = !!full;
  const date = new Date(free.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const shortDate = new Date(free.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const formatPagesRead = (pages?: string[]) => {
    const list = (pages && pages.length ? pages : ["/"]).map((p) => (p === "/" ? "homepage" : p));
    return `Checked ${list.join(" + ")} · ${shortDate}`;
  };
  const compNames = free.competitors.map((c) => c.name);
  const overallImproved = !!latestScore && latestScore.overall > free.overall;
  const displayedOverall = overallImproved ? latestScore!.overall : free.overall;
  const metrics = [
    ...(free.freeScores.idea
      ? [{ key: "idea", label: "Idea", score: free.freeScores.idea.score, delta: 0, hook: free.freeScores.idea.hook }]
      : []),
    ...SCORE_KEYS.map((k) => {
      const baseScore = free.freeScores[k].score;
      const updated = latestScore ? Math.max(baseScore, latestScore.scores[k]) : baseScore;
      return {
        key: k,
        label: SCORE_META[k].label,
        score: updated,
        delta: updated - baseScore,
        hook: free.freeScores[k].hook,
      };
    }),
  ];
  const rankedLeaks = [...metrics].sort((a, b) => a.score - b.score);
  const biggestLeak = rankedLeaks[0] && rankedLeaks[0].score < 70 ? rankedLeaks[0] : null;
  const weakAreas = rankedLeaks.filter((m) => m.score < 70).slice(0, 2);
  const unlockHeadline =
    weakAreas.length >= 2
      ? `${weakAreas[0].label} (${weakAreas[0].score}) and ${weakAreas[1].label} (${weakAreas[1].score}) are costing you visitors on ${free.domain}.`
      : weakAreas.length === 1
        ? `${weakAreas[0].label} (${weakAreas[0].score}) is costing you visitors on ${free.domain}.`
        : rankedLeaks[0]
          ? `Fix ${rankedLeaks[0].label} (${rankedLeaks[0].score}) and push ${free.domain} past ${free.overall}/100.`
          : free.blindSpotCount
            ? `${free.blindSpotCount} blind spots found on ${free.domain}.`
            : `Your full report on ${free.domain} is ready.`;
  // Only list sections that exist for this report.
  const hasGraveyard =
    free.teasers.graveyard > 0 ||
    free.teasers.traps > 0 ||
    (full?.graveyard?.length ?? 0) > 0 ||
    (full?.categoryTraps?.length ?? 0) > 0;
  const hasObjections = free.teasers.objections > 0 || (full?.objections?.length ?? 0) > 0;
  const present: Record<string, boolean> = {
    idea: free.teasers.hasIdea,
    "page-vs-page": !!free.selfSignals && free.competitors.some((c) => c.signals),
    features: free.teasers.gaps > 0 || !!full?.features,
    graveyard: hasGraveyard,
    objections: hasObjections,
  };
  const nav = NAV.filter((n) => present[n.id] ?? true);

  return (
    <div className="min-h-screen bg-bg">
      {/* app header */}
      <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 text-[13.5px]">
            <Logo />
            <span className="hidden text-faint sm:inline">/</span>
            <span className="hidden text-muted sm:inline">Reports</span>
            <span className="hidden text-faint sm:inline">/</span>
            <span className="hidden truncate font-medium text-ink sm:inline">{free.domain}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {(!unlocked || pdfUrl) && (
              <Link href="/#roast" className="hidden h-9 items-center rounded-md border border-line bg-white px-3 text-[13px] font-medium text-ink-2 hover:bg-[#f7f8fa] sm:inline-flex">
                New roast
              </Link>
            )}
            {unlocked ? (
              pdfUrl ? (
                <a href={pdfUrl} className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-3.5 text-[13px] font-medium text-white hover:bg-[#1f242c]">
                  <Download size={14} /> Download PDF
                </a>
              ) : (
                <Link href="/#roast" className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-3.5 text-[13px] font-medium text-white hover:bg-[#1f242c]">
                  Roast my startup
                </Link>
              )
            ) : (
              <UnlockButton id={free.id} price={price} charge={charge} />
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[196px_1fr] lg:py-10">
        {/* sidebar */}
        <aside className="hidden lg:block">
          <nav className="sticky top-24" aria-label="Report sections">
            <ul className="space-y-0.5">
              {nav.map(({ id, label, icon: Icon, paid }) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13.5px] text-ink-2 transition-colors hover:bg-white hover:text-ink">
                    <Icon size={15} className="text-faint" aria-hidden="true" />
                    <span className="flex-1">{label}</span>
                    {paid && !unlocked && <Lock size={12} className="text-faint" aria-label="Locked" />}
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-8 space-y-3 border-t border-line pt-5 text-[12.5px]">
              <div>
                <dt className="text-faint">Roasted</dt>
                <dd className="mt-0.5 text-ink-2">{date}</dd>
              </div>
              <div>
                <dt className="text-faint">Pages read</dt>
                <dd className="mt-0.5 text-ink-2">{free.site.pagesCrawled.length}</dd>
              </div>
              <div>
                <dt className="text-faint">Checks run</dt>
                <dd className="mt-0.5 text-ink-2">{free.trace.length}</dd>
              </div>
              {free.mode === "demo" && (
                <div>
                  <dt className="text-faint">Engine</dt>
                  <dd className="mt-0.5 text-[#b54708]">Demo (no AI key)</dd>
                </div>
              )}
            </dl>
          </nav>
        </aside>

        <main className="min-w-0 space-y-12">
          {notice}

          {/* ── Overview ─────────────────────────── */}
          <section aria-labelledby="overview-title">
            <div id="overview" className="scroll-mt-20 overflow-hidden rounded-lg border border-line bg-white">
              <div className="flex flex-col gap-8 p-6 sm:p-8 md:flex-row md:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(free.domain)}&sz=64`}
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      className="h-4 w-4 rounded-sm"
                      referrerPolicy="no-referrer"
                    />
                    <a href={free.url} target="_blank" rel="noopener noreferrer nofollow" className="font-medium text-ink hover:underline">
                      {free.domain}
                    </a>
                    {free.category && <span className="rounded-md bg-[#f2f4f7] px-2 py-0.5 text-[12px] text-ink-2">{free.category}</span>}
                    {!unlocked && biggestLeak && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#fef3f2] px-2 py-0.5 text-[12px] font-medium text-[#b42318] ring-1 ring-inset ring-[#fecdca]">
                        <AlertTriangle size={12} aria-hidden="true" /> {`Biggest leak: ${biggestLeak.label} (${biggestLeak.score}/100)`}
                      </span>
                    )}
                    {upToDateSince && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#ecfdf3] px-2 py-0.5 text-[12px] font-medium text-[#067647]">
                        <Check size={12} strokeWidth={2.5} aria-hidden="true" /> Up to date since {upToDateSince}
                      </span>
                    )}
                  </div>
                  <h1 id="overview-title" className="mt-3 text-[26px] font-semibold leading-tight tracking-display text-ink sm:text-[32px]">
                    {free.verdict}
                  </h1>
                  <p className="mt-1.5 text-[14px] text-muted">{free.oneLiner}</p>
                  <blockquote className="mt-5 border-l-2 border-ink pl-4 text-[15px] leading-relaxed text-ink-2">{free.roast}</blockquote>
                </div>
                <div className="flex shrink-0 flex-col items-center justify-center md:w-[196px] md:border-l md:border-line md:pl-8">
                  <ScoreRing score={displayedOverall} size={136} stroke={8} label={overallImproved ? "updated" : "overall"} />
                  {overallImproved && latestScore && (
                    <span className="mt-2.5 inline-flex items-center rounded-full bg-[#ecfdf3] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                      {`Up from ${free.overall} → ${latestScore.overall}`}
                    </span>
                  )}
                </div>
              </div>

              <dl className={`grid grid-cols-2 divide-line border-t border-line sm:divide-x ${free.freeScores.idea ? "sm:grid-cols-5" : "sm:grid-cols-4"}`}>
                {metrics.map((m, i) => {
                  const isLeak = biggestLeak?.key === m.key;
                  return (
                    <div
                      key={m.key}
                      className={`px-5 py-4 ${isLeak ? "bg-[#fffbfa]" : ""} ${i % 2 ? "border-l border-line sm:border-l-0" : ""} ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${metrics.length === 5 && i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                    >
                      <dt className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{m.label}</span>
                        {isLeak && (
                          <span className="rounded bg-[#fef3f2] px-1.5 py-0.5 text-[10px] font-semibold leading-none text-[#b42318] ring-1 ring-inset ring-[#fecdca]">
                            Biggest leak
                          </span>
                        )}
                      </dt>
                      <dd className="mt-1.5">
                        <div className="flex items-baseline gap-1">
                          <span className="text-[24px] font-semibold tabular-nums tracking-[-0.02em]" style={{ color: scoreColor(m.score) }}>
                            {m.score}
                          </span>
                          <span className="text-[12px] text-faint">/100</span>
                          {m.delta > 0 && (
                            <span className="ml-1 inline-flex items-center rounded bg-[#ecfdf3] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                              {`+${m.delta}`}
                            </span>
                          )}
                        </div>
                        {m.hook && <p className={`mt-1.5 text-[12.5px] leading-snug ${isLeak ? "font-medium text-ink" : "text-muted"}`}>{m.hook}</p>}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {(free.screenshots?.desktopUrl || free.screenshots?.mobileUrl) && (
                <div className="border-t border-line bg-[#fafbfc]/70 px-5 py-5 sm:px-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                      <Eye size={13} aria-hidden="true" /> Above-the-fold capture
                    </span>
                    <span className="font-mono text-[11.5px] text-faint">
                      {[free.screenshots.desktopUrl ? "Desktop 1440×900" : "", free.screenshots.mobileUrl ? "Mobile 390×844" : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </div>
                  <div
                    className={
                      free.screenshots.desktopUrl && free.screenshots.mobileUrl
                        ? "grid items-start gap-4 sm:grid-cols-[minmax(0,3.1fr)_minmax(0,1fr)]"
                        : "max-w-[680px]"
                    }
                  >
                    {free.screenshots.desktopUrl && (
                      <figure className="overflow-hidden rounded-lg border border-line bg-white shadow-[0_1px_2px_rgba(14,17,22,0.04)]">
                        <figcaption className="flex items-center justify-between gap-2 border-b border-line bg-[#fafbfc] px-3 py-1.5">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="flex shrink-0 gap-1" aria-hidden="true">
                              <span className="h-2 w-2 rounded-full bg-[#e4e7ec]" />
                              <span className="h-2 w-2 rounded-full bg-[#e4e7ec]" />
                              <span className="h-2 w-2 rounded-full bg-[#e4e7ec]" />
                            </span>
                            <span className="truncate font-mono text-[11px] text-faint">{free.domain}</span>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] text-faint">
                            <Monitor size={11} aria-hidden="true" /> 1440×900
                          </span>
                        </figcaption>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#f2f4f7]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={free.screenshots.desktopUrl}
                            alt={`Desktop above-the-fold screenshot of ${free.domain}`}
                            width={1440}
                            height={900}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </figure>
                    )}
                    {free.screenshots.mobileUrl && (
                      <figure
                        className={`overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_1px_2px_rgba(14,17,22,0.04)] ${
                          free.screenshots.desktopUrl ? "mx-auto w-full max-w-[210px] sm:max-w-none" : "w-full max-w-[230px]"
                        }`}
                      >
                        <figcaption className="flex items-center justify-between gap-2 border-b border-line bg-[#fafbfc] px-3 py-1.5">
                          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-faint">
                            <Smartphone size={11} aria-hidden="true" /> Mobile
                          </span>
                          <span className="font-mono text-[10.5px] text-faint">390×844</span>
                        </figcaption>
                        <div className="aspect-[390/844] w-full overflow-hidden bg-[#f2f4f7]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={free.screenshots.mobileUrl}
                            alt={`Mobile above-the-fold screenshot of ${free.domain}`}
                            width={390}
                            height={844}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </figure>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-[#fafbfc] px-6 py-3">
                <span className="text-[12.5px] text-muted">Share this roast</span>
                <ShareBar shareUrl={shareUrl} tweet={tweet} cardUrl={cardUrl} />
              </div>
            </div>

            {!unlocked && (
              <div className="mt-4 flex flex-col justify-between gap-4 rounded-lg bg-ink px-6 py-5 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="text-[15px] font-semibold">{unlockHeadline}</p>
                  <p className="mt-0.5 text-[13px] text-white/60">
                    {[
                      free.teasers.hasIdea ? "An idea roast" : null,
                      compNames.length ? `teardown vs ${compNames.join(", ")}` : null,
                      free.teasers.gaps ? `${free.teasers.gaps} feature gaps` : null,
                      free.teasers.graveyard
                        ? `${free.teasers.graveyard} failed startups to learn from`
                        : free.teasers.traps
                          ? `${free.teasers.traps} category failure traps to avoid`
                          : null,
                      free.teasers.objections ? `${free.teasers.objections} buyer objections + copy fixes` : null,
                      "full score breakdowns, a growth plan and a rewritten hero",
                    ]
                      .filter(Boolean)
                      .join(", ")
                      .replace(/^./, (c) => c.toUpperCase())}
                    . PDF included.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                  <UnlockButton id={free.id} price={price} charge={charge} variant="light" />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href="/r/sample"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      See a sample full report
                    </a>
                    <span className="text-[11px] text-white/30" aria-hidden="true">
                      ·
                    </span>
                    <RestoreAccess reportId={free.id} domain={free.domain} />
                  </div>
                </div>
              </div>
            )}

            {unlocked && privateUrl && (
              <div className="mt-4 flex flex-col justify-between gap-3 rounded-lg border border-line bg-white px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-[13px] text-muted">
                  <span className="font-medium text-ink">Full report unlocked.</span> Bookmark this page; its link is private.
                </p>
                <CopyButton text={privateUrl} label="Copy private link" />
              </div>
            )}
            {unlocked && fixCheck && <div className="mt-4">{fixCheck}</div>}
          </section>

          {/* ── Blind spots ──────────────────────── */}
          <section>
            <SectionHead id="blind-spots" title="Blind spots" meta={free.blindSpotCount ? `${free.blindSpotCount} found` : undefined} locked={!unlocked && free.blindSpotCount > 1} />
            {full && full.blindSpots.length ? (
              <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
                {full.blindSpots.map((b, i) => (
                  <li key={`${i}-${b.title}`} className="grid gap-4 px-5 py-5 sm:grid-cols-[40px_1fr]">
                    <span className="font-mono text-[12.5px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">{b.title}</p>
                      <div className="mt-3 grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Evidence</p>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{b.evidence}</p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Fix</p>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{b.fix}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            ) : !unlocked && free.firstBlindSpot ? (
              <div className="overflow-hidden rounded-lg border border-line bg-white">
                <div className="grid gap-4 px-5 py-5 sm:grid-cols-[40px_1fr]">
                  <span className="font-mono text-[12.5px] text-faint">01</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">{free.firstBlindSpot.title}</p>
                      <span className="rounded bg-[#ecfdf3] px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                        Free preview
                      </span>
                    </div>
                    <div className="mt-3 grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Evidence</p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{free.firstBlindSpot.evidence}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Fix</p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{free.firstBlindSpot.fix}</p>
                      </div>
                    </div>
                  </div>
                </div>
                {free.blindSpotCount > 1 && (
                  <div className="border-t border-line">
                    <Locked
                      id={free.id}
                      price={price}
                      charge={charge}
                      inline
                      title={`${free.blindSpotCount - 1} more blind spot${free.blindSpotCount - 1 === 1 ? "" : "s"}`}
                      detail="Exact evidence from your page and concrete fixes for each."
                    />
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[13.5px] text-muted">No blind spots recorded for this roast.</p>
            )}
            {!unlocked && (
              <EmailCapture reportId={free.id} domain={free.domain} hasSecondBlindSpot={free.blindSpotCount > 1} />
            )}
          </section>

          {/* ── The idea ─────────────────────────── */}
          {free.teasers.hasIdea && (
            <section>
              <SectionHead id="idea" title="The idea" meta="Problem · timing · money · moat · distribution" locked={!unlocked} />
              {full?.idea ? (
                <div className="overflow-hidden rounded-lg border border-line bg-white">
                  <div className="flex items-start justify-between gap-6 px-5 py-5">
                    <div>
                      <p className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">{full.idea.verdict}</p>
                      <p className="mt-1 max-w-[620px] text-[13.5px] leading-relaxed text-muted">{full.idea.summary}</p>
                    </div>
                    <span className="shrink-0 text-[28px] font-semibold leading-none tabular-nums tracking-[-0.02em]" style={{ color: scoreColor(full.idea.score) }}>
                      {full.idea.score}
                    </span>
                  </div>
                  <dl className="grid border-t border-line sm:grid-cols-2">
                    {(
                      [
                        ["Problem", full.idea.problem],
                        ["Timing", full.idea.timing],
                        ["Money", full.idea.money],
                        ["Moat", full.idea.moat],
                        ["Distribution", full.idea.distribution],
                      ] as const
                    )
                      .filter(([, v]) => v)
                      .map(([k, v], i) => (
                        <div key={k} className={`border-line px-5 py-4 ${i ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""}`}>
                          <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{k}</dt>
                          <dd className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{v}</dd>
                        </div>
                      ))}
                  </dl>
                  {full.idea.hardQuestion && (
                    <div className="border-t border-line bg-[#fafbfc] px-5 py-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">The question an investor will ask</p>
                      <p className="mt-1 border-l-2 border-ink pl-3 text-[14px] font-medium text-ink">{full.idea.hardQuestion}</p>
                    </div>
                  )}
                  {full.idea.risks.length > 0 && (
                    <ul className="space-y-1.5 border-t border-line px-5 py-4">
                      {full.idea.risks.map((r, i) => (
                        <li key={`${i}-${r}`} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                          <AlertTriangle size={14} className="mt-[3px] shrink-0 text-[#dc6803]" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : !unlocked && free.ideaPreview ? (
                <div className="overflow-hidden rounded-lg border border-line bg-white">
                  <div className="flex items-start justify-between gap-6 px-5 py-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">{free.ideaPreview.verdict}</p>
                      <span className="rounded bg-[#ecfdf3] px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                        Free preview
                      </span>
                    </div>
                    {free.freeScores.idea && (
                      <span
                        className="shrink-0 text-[28px] font-semibold leading-none tabular-nums tracking-[-0.02em]"
                        style={{ color: scoreColor(free.freeScores.idea.score) }}
                      >
                        {free.freeScores.idea.score}
                      </span>
                    )}
                  </div>
                  {free.ideaPreview.hardQuestion && (
                    <div className="border-t border-line bg-[#fafbfc] px-5 py-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">The question an investor will ask</p>
                      <p className="mt-1 border-l-2 border-ink pl-3 text-[14px] font-medium text-ink">{free.ideaPreview.hardQuestion}</p>
                    </div>
                  )}
                  <div className="border-t border-line">
                    <Locked
                      id={free.id}
                      price={price}
                      charge={charge}
                      inline
                      title="5-pillar breakdown and top risks"
                      detail="Problem, timing, money, moat, distribution, and the 3 biggest business risks."
                    />
                  </div>
                </div>
              ) : (
                <Locked
                  id={free.id}
                  price={price}
                  charge={charge}
                  title="Full business & idea roast"
                  detail="Problem, timing, money, moat, distribution, the investor question, and top risks."
                />
              )}
            </section>
          )}

          {/* ── Competitors ──────────────────────── */}
          <section>
            <SectionHead
              id="competitors"
              title="Competitors"
              meta={free.competitors.length ? `${free.competitors.length} compared` : undefined}
              locked={!unlocked && free.competitors.length > (free.firstComparison ? 1 : 0)}
            />
            {free.competitors.length ? (
              <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
                {free.competitors.map((c, i) => {
                  const previewInsight =
                    !unlocked && free.firstComparison && (free.firstComparison.domain === c.domain || (i === 0 && !free.competitors.some((x) => x.domain === free.firstComparison!.domain)))
                      ? free.firstComparison
                      : null;
                  const insight = full ? full.comparison.find((x) => x.domain === c.domain) : previewInsight;
                  return (
                    <div key={c.domain} className="px-5 py-5">
                      <div className="flex items-start gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={c.logo}
                          alt=""
                          width={32}
                          height={32}
                          loading="lazy"
                          decoding="async"
                          className="h-8 w-8 shrink-0 rounded-md border border-line bg-white object-contain p-0.5"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <p className="text-[14.5px] font-semibold text-ink">{c.name}</p>
                            <a href={`https://${c.domain}`} target="_blank" rel="noopener noreferrer nofollow" className="font-mono text-[12px] text-faint hover:text-ink">
                              {c.domain}
                            </a>
                            {previewInsight && (
                              <span className="rounded bg-[#ecfdf3] px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                                Free preview
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center rounded bg-[#f7f8fa] px-1.5 py-0.5 font-mono text-[10.5px] text-faint ring-1 ring-inset ring-line">
                              {formatPagesRead(c.pagesRead)}
                            </span>
                            {c.pricingUnreadable && (
                              <span className="inline-flex items-center rounded bg-[#fffaeb] px-1.5 py-0.5 text-[10.5px] font-medium text-[#b54708] ring-1 ring-inset ring-[#fedf89]">
                                Pricing page not readable
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[13.5px] text-muted">Their headline: “{c.headline}”</p>
                        </div>
                      </div>
                      {insight ? (
                        <div className="mt-4 overflow-hidden rounded-md border border-line">
                          <dl className={`grid gap-px bg-line ${insight.whyWinning ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                            {[
                              ...(insight.whyWinning ? [["Why they're winning", insight.whyWinning]] : []),
                              ["They do better", insight.theyDoBetter],
                              ["Where you win", insight.youDoBetter],
                              ["Steal this", insight.steal],
                            ].map(([k, v]) => (
                              <div key={k} className="bg-white p-3.5">
                                <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{k}</dt>
                                <dd className="mt-1 text-[13px] leading-relaxed text-ink-2">{v}</dd>
                              </div>
                            ))}
                          </dl>
                          {insight.userComplaints && insight.userComplaints.length > 0 && (
                            <div className="border-t border-line bg-[#fffbfa] px-3.5 py-3">
                              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#b42318]">
                                What users hate about them
                              </p>
                              <ul className="mt-2 space-y-1.5">
                                {insight.userComplaints.map((uc, idx) => {
                                  const src = complaintSource(uc.sourceUrl);
                                  return (
                                    <li
                                      key={`${idx}-${uc.complaint}`}
                                      className="flex items-start justify-between gap-3 text-[13px] leading-relaxed text-ink-2"
                                    >
                                      <span className="flex gap-2">
                                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f04438]" aria-hidden="true" />
                                        <span>{uc.complaint}</span>
                                      </span>
                                      {src && (
                                        <a
                                          href={src.href}
                                          target="_blank"
                                          rel="noopener noreferrer nofollow"
                                          className="inline-flex shrink-0 items-center gap-1 rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-ink-2 hover:text-ink"
                                        >
                                          {src.label}
                                          <ExternalLink size={10} aria-hidden="true" />
                                        </a>
                                      )}
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          )}
                        </div>
                      ) : !unlocked ? (
                        <p className="mt-3 flex items-center gap-1.5 rounded-md border border-line bg-[#fafbfc] px-3 py-2 text-[12.5px] text-muted">
                          <Lock size={12} className="shrink-0 text-faint" aria-hidden="true" />
                          <span>Full teardown (why they&apos;re winning, what they do better, where you win, what to steal)</span>
                        </p>
                      ) : null}
                    </div>
                  );
                })}
                {!unlocked && free.competitors.length > (free.firstComparison ? 1 : 0) && (
                  <Locked
                    id={free.id}
                    price={price}
                    charge={charge}
                    inline
                    title={(() => {
                      const lockedCount = free.competitors.length - (free.firstComparison ? 1 : 0);
                      return `${lockedCount} more competitor teardown${lockedCount === 1 ? "" : "s"}`;
                    })()}
                  />
                )}
              </div>
            ) : (
              <p className="rounded-lg border border-line bg-white px-5 py-4 text-[13.5px] text-muted">We couldn&apos;t confidently identify and read competitors for this site.</p>
            )}
          </section>

          {/* ── Page vs page (free: objective facts read off each site) ── */}
          {free.selfSignals && free.competitors.some((c) => c.signals) && (
            <section>
              <SectionHead id="page-vs-page" title="Page vs page" meta="Read straight off each homepage" />
              <div className="overflow-x-auto rounded-lg border border-line bg-white">
                <table className="w-full min-w-[640px] text-left text-[13px]">
                  <thead className="border-b border-line bg-[#fafbfc] text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                    <tr>
                      <th className="px-5 py-2.5 font-medium">Site</th>
                      <th className="px-4 py-2.5 font-medium">Prices shown</th>
                      <th className="px-4 py-2.5 font-medium">Free plan or trial</th>
                      <th className="px-4 py-2.5 font-medium">Proof on page</th>
                      <th className="px-4 py-2.5 font-medium">Main button</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {[
                      { name: "You", domain: free.domain, s: free.selfSignals, you: true, pricingUnreadable: false },
                      ...free.competitors
                        .filter((c) => c.signals)
                        .map((c) => ({ name: c.name, domain: c.domain, s: c.signals!, you: false, pricingUnreadable: !!c.pricingUnreadable })),
                    ].map((row) => (
                      <tr key={`${row.you ? "you" : "comp"}-${row.domain}`} className={row.you ? "bg-[#f7f9fc]" : ""}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(row.domain)}&sz=64`}
                              alt=""
                              width={16}
                              height={16}
                              loading="lazy"
                              decoding="async"
                              className="h-4 w-4 rounded-sm"
                              referrerPolicy="no-referrer"
                            />
                            <span className="font-medium text-ink">{row.name}</span>
                            {row.you && <span className="font-mono text-[11px] text-faint">{row.domain}</span>}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-ink-2">
                          {row.pricingUnreadable ? (
                            <span className="text-[12px] text-[#b54708]">Pricing page not readable</span>
                          ) : (
                            formatPriceRange(row.s.pricing, row.s.freeOffer, row.s.hasPricingPage) ?? (
                              <Minus size={14} className="text-faint" aria-label="No" />
                            )
                          )}
                        </td>
                        <td className="px-4 py-3">{row.s.freeOffer ? <Check size={15} strokeWidth={2.5} className="text-[#12b76a]" aria-label="Yes" /> : <Minus size={14} className="text-faint" aria-label="No" />}</td>
                        <td className="px-4 py-3 tabular-nums text-ink-2">{row.s.proof ? `${row.s.proof} signals` : <Minus size={14} className="text-faint" aria-label="None" />}</td>
                        <td className="max-w-[180px] truncate px-4 py-3 text-ink-2">{row.s.primaryCta ? `“${row.s.primaryCta}”` : <Minus size={14} className="text-faint" aria-label="None" />}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[12px] text-faint">
                {`Read live · ${shortDate} across ${free.domain} and ${free.competitors.filter((c) => c.signals).length} verified competitor${free.competitors.filter((c) => c.signals).length === 1 ? "" : "s"} (homepage + /pricing where readable).`}
              </p>
            </section>
          )}

          {/* ── Features ─────────────────────────── */}
          {(free.teasers.gaps > 0 || full?.features) && (
            <section>
              <SectionHead id="features" title="Features" meta={free.teasers.gaps ? `${free.teasers.gaps} gaps vs competitors` : undefined} locked={!unlocked} />
              {full?.features ? (
                <div className="overflow-hidden rounded-lg border border-line bg-white">
                  <div className="px-5 py-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">What you offer</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {full.features.yours.map((f, i) => (
                        <li key={`${i}-${f}`} className="rounded-md border border-line px-2 py-0.5 text-[12.5px] text-ink-2">
                          {f}
                        </li>
                      ))}
                    </ul>
                    {full.features.unique.length > 0 && (
                      <p className="mt-3 text-[12.5px] text-muted">
                        <span className="font-medium text-ink">Only you:</span> {full.features.unique.join(", ")}
                      </p>
                    )}
                  </div>
                  {full.features.gaps.length > 0 && (
                    <table className="w-full border-t border-line text-left text-[13px]">
                      <thead className="border-b border-line bg-[#fafbfc] text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                        <tr>
                          <th className="px-5 py-2.5 font-medium">They have, you don&apos;t</th>
                          <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Who</th>
                          <th className="px-4 py-2.5 font-medium">Why it matters</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {full.features.gaps.map((g, i) => (
                          <tr key={`${i}-${g.feature}`}>
                            <td className="px-5 py-3 font-medium text-ink">
                              {g.feature}
                              <span className="mt-0.5 block text-[12px] font-normal text-faint sm:hidden">{g.who.join(", ")}</span>
                            </td>
                            <td className="hidden px-4 py-3 text-ink-2 sm:table-cell">{g.who.join(", ")}</td>
                            <td className="px-4 py-3 text-muted">{g.why}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              ) : (
                <Locked
                  id={free.id}
                  price={price}
                  charge={charge}
                  title={`${free.teasers.gaps} feature gap${free.teasers.gaps === 1 ? "" : "s"}${compNames.length ? ` vs ${compNames.slice(0, 3).join(", ")}` : ""}`}
                  detail="Features you offer, what only you have, and why each missing feature matters to buyers."
                />
              )}
            </section>
          )}

          {/* ── Graveyard ────────────────────────── */}
          {hasGraveyard && (
            <section>
              {(() => {
                const deadCount = full ? full.graveyard?.length ?? 0 : free.teasers.graveyard;
                const trapCount = full ? full.categoryTraps?.length ?? 0 : free.teasers.traps;
                const meta =
                  deadCount > 0
                    ? `${deadCount} startup${deadCount === 1 ? "" : "s"} that didn't make it`
                    : `${trapCount} category failure trap${trapCount === 1 ? "" : "s"}`;
                return <SectionHead id="graveyard" title="Graveyard" meta={meta} locked={!unlocked} />;
              })()}
              {full?.graveyard?.length ? (
                <>
                  <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
                    {full.graveyard.map((g, i) => (
                      <li key={`${i}-${g.name}`} className="px-5 py-4">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <p className="text-[14.5px] font-semibold text-ink">{g.name}</p>
                          {g.years && <span className="font-mono text-[12px] text-faint">{g.years}</span>}
                        </div>
                        <p className="mt-0.5 text-[13px] text-muted">{g.what}</p>
                        <dl className="mt-3 grid gap-4 md:grid-cols-2">
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">What went wrong</dt>
                            <dd className="mt-1 text-[13px] leading-relaxed text-ink-2">{g.whyFailed}</dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Don&apos;t repeat it</dt>
                            <dd className="mt-1 text-[13px] leading-relaxed text-ink-2">{g.lesson}</dd>
                          </div>
                        </dl>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-2 text-[12px] text-faint">Based on public reporting about these companies. Verify before citing.</p>
                </>
              ) : full?.categoryTraps?.length ? (
                <>
                  <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
                    {full.categoryTraps.map((t, i) => (
                      <li key={`${i}-${t.pattern}`} className="px-5 py-4">
                        <p className="text-[14.5px] font-semibold text-ink">{t.pattern}</p>
                        <dl className="mt-3 grid gap-4 md:grid-cols-2">
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Why it kills startups here</dt>
                            <dd className="mt-1 text-[13px] leading-relaxed text-ink-2">{t.whyItKills}</dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">How to avoid it</dt>
                            <dd className="mt-1 text-[13px] leading-relaxed text-ink-2">{t.howToAvoid}</dd>
                          </div>
                        </dl>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-2 text-[12px] text-faint">
                    No confirmed named shutdowns matched this exact niche; these are the recurring traps that kill startups in {free.category || "this space"}.
                  </p>
                </>
              ) : free.teasers.graveyard > 0 ? (
                <Locked
                  id={free.id}
                  price={price}
                  charge={charge}
                  title={`${free.teasers.graveyard} failed startup${free.teasers.graveyard === 1 ? "" : "s"} in ${free.category || "your space"}`}
                  detail="What they built, why they shut down, and the mistake not to repeat."
                />
              ) : (
                <Locked
                  id={free.id}
                  price={price}
                  charge={charge}
                  title={`${free.teasers.traps} category failure trap${free.teasers.traps === 1 ? "" : "s"} in ${free.category || "your space"}`}
                  detail="The recurring mistakes that kill startups in this space and how to avoid them."
                />
              )}
            </section>
          )}

          {/* ── Scores ───────────────────────────── */}
          <section>
            <SectionHead id="scores" title="Scores" meta="Design · Trust · Positioning · Revenue" locked={!unlocked} />
            {full ? (
              <div className="space-y-4">
                {full.visualAudit && (
                  <div className="overflow-hidden rounded-lg border border-line bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-[#fafbfc] px-5 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
                        <Monitor size={14} className="text-faint" aria-hidden="true" /> Visual inspection (Desktop &amp; Mobile)
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-medium ring-1 ring-inset ${
                          full.visualAudit.ctaVisibleWithoutScroll
                            ? "bg-[#ecfdf3] text-[#067647] ring-[#abefc6]"
                            : "bg-[#fef3f2] text-[#b42318] ring-[#fecdca]"
                        }`}
                      >
                        {full.visualAudit.ctaVisibleWithoutScroll ? (
                          <>
                            <Check size={12} strokeWidth={2.5} aria-hidden="true" /> CTA visible without scroll
                          </>
                        ) : (
                          <>
                            <AlertTriangle size={12} aria-hidden="true" /> CTA pushed below the fold
                          </>
                        )}
                      </span>
                    </div>
                    <div className="px-5 py-4">
                      <p className="text-[13.5px] leading-relaxed text-ink-2">{full.visualAudit.aboveFoldVerdict}</p>
                      {(full.visualAudit.mobileIssues.length > 0 || full.visualAudit.visualFixes.length > 0) && (
                        <div className="mt-4 grid gap-4 border-t border-line pt-4 md:grid-cols-2">
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
                              <Smartphone size={12} aria-hidden="true" /> Mobile issues (390×844)
                            </p>
                            {full.visualAudit.mobileIssues.length > 0 ? (
                              <ul className="mt-2 space-y-1.5">
                                {full.visualAudit.mobileIssues.map((t, i) => (
                                  <li key={`mi-${i}-${t}`} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                                    <XCircle size={14} className="mt-[3px] shrink-0 text-[#f04438]" aria-hidden="true" />
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="mt-2 text-[13px] text-muted">No major layout issues spotted on mobile.</p>
                            )}
                          </div>
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Visual fixes</p>
                            <ul className="mt-2 space-y-1.5">
                              {full.visualAudit.visualFixes.map((t, i) => (
                                <li key={`vf-${i}-${t}`} className="flex gap-2 text-[13px] leading-relaxed text-ink-2">
                                  <CheckCircle2 size={14} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                                  {t}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                <div className="grid gap-4 md:grid-cols-2">
                  {SCORE_KEYS.map((k) => {
                    const s = full.scores[k];
                    return (
                      <article key={k} className="rounded-lg border border-line bg-white p-5">
                        <div className="flex items-baseline justify-between">
                          <h3 className="text-[14.5px] font-semibold text-ink">{SCORE_META[k].label}</h3>
                          <span className="text-[22px] font-semibold tabular-nums tracking-[-0.02em]" style={{ color: scoreColor(s.score) }}>
                            {s.score}
                          </span>
                        </div>
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#eef1f5]">
                          <div className="h-full" style={{ width: `${s.score}%`, background: scoreColor(s.score) }} />
                        </div>
                        <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">{s.summary}</p>
                        {(s.issues.length > 0 || s.fixes.length > 0) && (
                          <ul className="mt-4 space-y-2 border-t border-line pt-4">
                            {s.issues.map((t, i) => (
                              <li key={`i-${i}-${t}`} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                                <XCircle size={14} className="mt-[3px] shrink-0 text-[#f04438]" aria-hidden="true" />
                                {t}
                              </li>
                            ))}
                            {s.fixes.map((t, i) => (
                              <li key={`f-${i}-${t}`} className="flex gap-2 text-[13px] leading-relaxed text-ink-2">
                                <CheckCircle2 size={14} className="mt-[3px] shrink-0 text-[#12b76a]" aria-hidden="true" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : (
              <Locked
                id={free.id}
                price={price}
                charge={charge}
                title={`Full breakdown for Design (${free.freeScores.design.score}), Trust (${free.freeScores.trust.score}), Positioning (${free.freeScores.positioning.score}) & Revenue (${free.freeScores.revenue.score})`}
                detail={
                  free.teasers.hasVisualAudit
                    ? "Includes desktop & mobile visual audit findings, page evidence, and step-by-step fixes to ship this week."
                    : "Every specific issue backed by page evidence and step-by-step fixes to ship this week."
                }
              />
            )}
          </section>

          {/* ── Buyer objections ─────────────────── */}
          {hasObjections && (
            <section>
              <SectionHead
                id="objections"
                title="Buyer objections"
                meta={(() => {
                  const count = full?.objections?.length ?? free.teasers.objections;
                  return count ? `${count} unanswered` : undefined;
                })()}
                locked={!unlocked}
              />
              {full?.objections?.length ? (
                <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
                  {full.objections.map((o, i) => (
                    <li key={`${i}-${o.objection}`} className="grid gap-4 px-5 py-5 sm:grid-cols-[40px_1fr]">
                      <span className="font-mono text-[12.5px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">“{o.objection}”</p>
                        <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Why they think it</p>
                            <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{o.whyTheyThinkIt}</p>
                          </div>
                          <div className="rounded-md border border-line bg-[#fafbfc] p-3.5">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Suggested copy to add</p>
                              <CopyButton text={o.suggestedCopy} label="Copy" />
                            </div>
                            <p className="mt-2 text-[13.5px] leading-relaxed text-ink">{o.suggestedCopy}</p>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <Locked
                  id={free.id}
                  price={price}
                  charge={charge}
                  title={`${free.teasers.objections} buyer objection${free.teasers.objections === 1 ? "" : "s"} ${free.domain} leaves unanswered`}
                  detail="The exact doubts stopping visitors from signing up, why your page triggers them, and ready-to-paste copy to neutralize each one."
                />
              )}
            </section>
          )}

          {/* ── Growth plan ──────────────────────── */}
          <section>
            <SectionHead id="growth" title="Growth plan" meta="Ranked by impact" locked={!unlocked} />
            {full ? (
              <div className="overflow-hidden rounded-lg border border-line bg-white">
                <div className="hidden grid-cols-[40px_1fr_90px_90px] gap-4 border-b border-line bg-[#fafbfc] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-faint sm:grid">
                  <span>#</span>
                  <span>Move</span>
                  <span>Impact</span>
                  <span>Effort</span>
                </div>
                <ol className="divide-y divide-line">
                  {full.growth.map((g, i) => (
                    <li key={`${i}-${g.title}`} className="grid gap-x-4 gap-y-2 px-5 py-4 sm:grid-cols-[40px_1fr_90px_90px]">
                      <span className="hidden font-mono text-[12.5px] text-faint sm:block">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="text-[14px] font-semibold text-ink">{g.title}</p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{g.detail}</p>
                      </div>
                      <span className="self-start">
                        <span className={`inline-flex rounded-md px-2 py-0.5 text-[11.5px] font-medium capitalize ring-1 ring-inset ${impactStyle[g.impact]}`}>{g.impact}</span>
                      </span>
                      <span className="self-start text-[12.5px] capitalize text-muted">{g.effort}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <Locked
                id={free.id}
                price={price}
                charge={charge}
                title={`5 to 7 prioritized growth moves for ${free.domain}`}
                detail="Ranked by impact and effort, tailored to your page and competitors."
              />
            )}
          </section>

          {/* ── Rewrite ──────────────────────────── */}
          <section>
            <SectionHead
              id="rewrite"
              title="Landing page rewrite"
              meta={full ? "Before / After · Ready for Cursor, Claude & v0" : "Hero, CTAs, value props & AI fix prompt"}
              locked={!unlocked}
            />
            {full ? (
              <RewriteCard
                domain={full.domain}
                company={full.company}
                category={full.category}
                original={{
                  h1: full.site.heroH1 || full.site.title || "",
                  subheadline: full.site.heroSubheadline || full.site.description || "",
                  primaryCta: full.site.primaryCta || full.selfSignals?.primaryCta || "",
                }}
                rewrite={full.rewrite}
                blindSpots={full.blindSpots}
                scores={full.scores}
                visualAudit={full.visualAudit}
              />
            ) : (
              <Locked
                id={free.id}
                price={price}
                charge={charge}
                title={`Copy-paste hero rewrite for ${free.domain}`}
                detail="Before/After hero comparison, new CTAs, 3 value props, proof line, and a Cursor / Claude / v0 AI Fix Prompt."
              />
            )}
          </section>

          {/* ── What we checked (free: proof of work) ── */}
          <section>
            <SectionHead id="checks" title="What we checked" meta={`${free.trace.length} checks · ${free.site.pagesCrawled.length} pages`} />
            {free.trace.length ? (
              <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
                {free.trace.map((l, i) => (
                  <li key={i} className="grid grid-cols-[20px_1fr] gap-3 px-5 py-3 sm:grid-cols-[20px_minmax(0,0.9fr)_minmax(0,1.3fr)]">
                    <span className="mt-[2px]">
                      {l.level === "warn" ? (
                        <AlertTriangle size={14} className="text-[#dc6803]" aria-label="Warning" />
                      ) : l.level === "info" ? (
                        <Info size={14} className="text-[#5f97e3]" aria-label="Info" />
                      ) : (
                        <Check size={15} className="text-[#12b76a]" strokeWidth={2.5} aria-label="Passed" />
                      )}
                    </span>
                    <span className="text-[13px] font-medium text-ink">{l.text}</span>
                    {l.detail && <span className="col-start-2 break-words text-[12.5px] text-muted sm:col-start-3">{l.detail}</span>}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-[13.5px] text-muted">This roast was created before check logs were recorded.</p>
            )}
          </section>

          {!unlocked && (
            <section className="flex flex-col items-start justify-between gap-4 rounded-lg border border-line bg-white px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <FileText size={18} className="mt-0.5 text-faint" aria-hidden="true" />
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">Get the full report</p>
                  <p className="text-[13px] text-muted">Blind spots, competitor teardown, scores, growth plan, rewrite and a PDF. One-time {price}.</p>
                </div>
              </div>
              <UnlockButton id={free.id} price={price} charge={charge} />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
