import "server-only";
import { randomBytes } from "node:crypto";
import { analyze, companyName } from "./analyze";
import { enrichVerifiedCompetitor, guessMarket, readCompetitor, sameMarket, signalsOf, type CompetitorRead } from "./competitors";
import { aiEnabled, analyzeVisuals } from "./groq";
import { intelEnabled, mineCompetitorComplaints } from "./intel";
import { formatPriceRange } from "./priceFormat";
import { captureScreenshots, persistScreenshots, screenshotEnabled } from "./screenshot";
import { strategize } from "./strategy";
import { cacheKeyFor, crawlSite, normalizeUrl } from "./crawl";
import { getJSON, setJSON, store } from "./store";
import { logoFor, type Report, type TraceLine, type VisualAudit } from "./types";

const ID_ALPHABET = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
/**
 * One roast per site. Coming back returns the original roast instead of generating fresh findings;
 * changes are verified with a paid fix check against the original findings, never re-roasted from scratch.
 */
export const CACHE_TTL = 60 * 60 * 24 * 365;
const DEMO_CACHE_TTL = 60 * 10;

const inflight = new Map<string, Promise<Report>>();

export function newId(len = 10): string {
  const bytes = randomBytes(len);
  let out = "";
  for (let i = 0; i < len; i++) out += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  return out;
}

export const isValidId = (id: string) => /^[A-Za-z0-9]{6,20}$/.test(id);

export async function getReport(id: string): Promise<Report | null> {
  if (!isValidId(id)) return null;
  const r = await getJSON<Partial<Report> & Omit<Report, "category" | "competitors" | "comparison" | "blindSpots" | "trace">>(`report:${id}`);
  if (!r) return null;
  // reports saved before competitors/blind spots existed
  return { ...r, category: r.category ?? "", competitors: r.competitors ?? [], comparison: r.comparison ?? [], blindSpots: r.blindSpots ?? [], trace: r.trace ?? [] };
}

export async function roastCount(): Promise<number> {
  return Number((await store().get("stats:roasts")) || 0);
}

/** The cached roast of the same site, if any. Demo roasts are skipped once a real AI key is configured. */
export async function findCachedReport(url: URL): Promise<Report | null> {
  const cachedId = await store().get(`cache:${cacheKeyFor(url)}`);
  if (!cachedId) return null;
  const report = await getReport(cachedId);
  if (report?.mode === "demo" && aiEnabled()) return null;
  return report;
}

// ── Live progress events (streamed to the browser as NDJSON) ─────────

export type RoastEvent =
  | { t: "meta"; domain: string; cached: boolean }
  | { t: "step"; text: string; detail?: string; level: TraceLine["level"] }
  | { t: "market"; category: string; audience: string }
  | { t: "competitor"; domain: string; name: string; logo: string; status: "found" | "read" | "failed"; headline?: string; note?: string }
  | { t: "ping" }
  | { t: "done"; id: string; overall: number; href?: string }
  | { t: "error"; error: string };

type Emit = (e: RoastEvent) => void;

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`);
const q = (s: string, n = 90) => `“${s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s}”`;

/** Refreshes a report's domain cache key TTL to a full 365 days (called on purchase & Fix Check completion). */
export async function refreshReportCache(report: Report): Promise<void> {
  if (report.mode === "demo") return;
  try {
    await store().set(`cache:${cacheKeyFor(new URL(report.url))}`, report.id, CACHE_TTL);
  } catch {}
}

/** Replays a stored roast's trace so returning visitors see the same checks, not new findings. */
export function replay(report: Report, emit: Emit, upToDateSince?: string, subpathNotice?: string) {
  const when = new Date(report.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  emit({ t: "meta", domain: report.domain, cached: true });
  if (subpathNotice) {
    emit({ t: "step", text: `${report.domain} already has an active roast from ${when}`, level: "info", detail: subpathNotice });
  } else {
    emit({ t: "step", text: `${report.domain} was already roasted on ${when}`, level: "info", detail: "Loading that roast. Fixed things since? Run a fix check from the report." });
  }
  for (const line of report.trace) emit({ t: "step", ...line });
  for (const c of report.competitors) emit({ t: "competitor", domain: c.domain, name: c.name, logo: c.logo, status: "read", headline: c.headline });
  if (upToDateSince) {
    emit({ t: "step", text: "This site is up to date", level: "ok", detail: `It passed its fix check on ${upToDateSince}. No need for another roast.` });
  }
  emit({ t: "done", id: report.id, overall: report.overall });
}

/** Crawl, find competitors, analyse and save. Every real check is emitted as it happens. */
export async function createReport(input: string, emit: Emit = () => {}, userCompetitors: string[] = []): Promise<Report> {
  const trace: TraceLine[] = [];
  const step = (text: string, level: TraceLine["level"] = "ok", detail?: string) => {
    const line: TraceLine = detail ? { text, detail, level } : { text, level };
    trace.push(line);
    emit({ t: "step", ...line });
  };

  const url = normalizeUrl(input);
  emit({ t: "meta", domain: url.hostname.replace(/^www\./, ""), cached: false });

  // 1. Your site
  const crawl = await crawlSite(url);
  const h = crawl.home;
  const host = new URL(h.url).hostname.replace(/^www\./, "");
  step(`Connected to ${host}`, "ok", `${h.status} · ${h.responseMs} ms · ${kb(h.bytes)} of HTML${h.https ? " · HTTPS" : " · no HTTPS"}`);
  step("Reading your title and meta description", h.metaDescription ? "ok" : "warn", h.metaDescription ? q(h.metaDescription) : `No meta description. Title: ${q(h.title || "none")}`);
  step("Reading your hero headline", h.h1.length ? "ok" : "warn", h.h1.length ? q(h.h1[0]) : "No H1 on the page");
  step("Scanning section headings", h.h2.length >= 3 ? "ok" : "warn", `${h.h2.length} sections${h.h2[0] ? `, starting with ${q(h.h2[0], 50)}` : ""}`);
  step(
    "Checking calls to action",
    h.ctas.length ? "ok" : "warn",
    h.ctas.length ? `Found ${h.ctas.length}: ${h.ctas.slice(0, 3).map((c) => `“${c}”`).join(", ")}` : "No clear call to action found",
  );
  step(
    "Looking for social proof",
    h.testimonialSignals || h.logoImages >= 3 ? "ok" : "warn",
    `${h.testimonialSignals} testimonial blocks · ${h.logoImages} logo images${h.numbers.length ? ` · stats: ${h.numbers.slice(0, 2).join(", ")}` : ""}`,
  );
  step(
    "Confirming trust signals",
    h.hasPrivacy && h.hasContact ? "ok" : "warn",
    [h.hasPrivacy ? "privacy ✓" : "no privacy page", h.hasTerms ? "terms ✓" : "no terms", h.hasContact ? "contact ✓" : "no contact", h.trustPhrases[0] ? `“${h.trustPhrases[0]}”` : ""].filter(Boolean).join(" · "),
  );
  const pricing = crawl.extraPages.find((p) => p.kind === "pricing");
  const prices = [...h.priceMentions, ...(pricing?.priceMentions || [])];
  step(
    pricing ? `Reading your pricing page` : "Checking pricing",
    prices.length ? "ok" : "warn",
    prices.length ? `${pricing ? new URL(pricing.url).pathname + " · " : ""}${[...new Set(prices)].slice(0, 3).join(", ")}` : "No prices found on the homepage or a pricing page",
  );
  const featuresPage = crawl.extraPages.find((p) => p.kind === "features");
  if (featuresPage) {
    step("Reading your features page", "ok", `${new URL(featuresPage.url).pathname}${featuresPage.h1[0] ? ` · ${q(featuresPage.h1[0], 60)}` : ""}`);
  }
  const about = crawl.extraPages.find((p) => p.kind === "about");
  if (about) step("Reading your about page", "ok", `${new URL(about.url).pathname}${about.h1[0] ? ` · ${q(about.h1[0], 60)}` : ""}`);
  step(
    "Checking mobile, speed and share preview",
    h.viewport && h.ogImage && h.bytes < 1_500_000 ? "ok" : "warn",
    `${h.viewport ? "mobile viewport ✓" : "no mobile viewport"} · ${h.ogImage ? "share image ✓" : "no share image"} · ${h.images} images, ${h.imagesMissingAlt} missing alt`,
  );
  if (crawl.renderedText) step("Rendering JavaScript content", "info", "Raw HTML was thin, so we read the rendered page");

  // Capture desktop (1440×900) and mobile (390×844) above-the-fold screenshots in parallel with market discovery.
  const canScreenshot = screenshotEnabled();
  const capturePromise = canScreenshot ? captureScreenshots(h.url) : Promise.resolve(null);
  if (canScreenshot) step("Capturing desktop & mobile screenshots", "info", "1440×900 desktop · 390×844 mobile");

  // 2. Your market (live search + founder-specified rivals + product profile)
  const market = await guessMarket(h, host, userCompetitors);
  if (market.category || market.audience) {
    emit({ t: "market", category: market.category, audience: market.audience });
    step("Mapping your market", "info", `${market.category}${market.audience ? ` · for ${market.audience.toLowerCase()}` : ""}`);
  } else {
    step("Mapping your market", "warn", "Couldn't map the category automatically; roasting your page directly");
  }

  // Show four; read up to six more quietly as backups for any that are unreachable or fail strict 4+/5 verification.
  const MAX_COMPS = 4;
  const seeds = market.seeds.slice(0, MAX_COMPS);
  const backups = market.seeds.slice(MAX_COMPS, 10);
  for (const s of seeds) emit({ t: "competitor", domain: s.domain, name: s.name, logo: logoFor(s.domain), status: "found" });

  const candidates = [...seeds, ...backups];
  const reads = await Promise.all(candidates.map((s) => readCompetitor(s)));
  const reached = reads.filter((r): r is CompetitorRead => !!r);

  // Strict fail-closed 4+/5 directness check before deep crawling /pricing and /features.
  const keep = await sameMarket(reached, {
    name: companyName(crawl),
    summary: `${h.title}. ${h.metaDescription || h.ogDescription}`,
    category: market.category,
    coreJob: market.coreJob,
    audience: market.audience,
    platform: market.platform,
    priceTier: market.priceTier,
  });
  const ok = (r: CompetitorRead | null): r is CompetitorRead => !!r && keep.has(r.domain);

  const selected: CompetitorRead[] = [];
  candidates.forEach((s, i) => {
    const r = reads[i];
    const base = { t: "competitor" as const, domain: s.domain, name: s.name, logo: logoFor(s.domain) };
    const isBackup = i >= seeds.length;
    if (isBackup) {
      if (ok(r) && selected.length < MAX_COMPS) {
        emit({ ...base, status: "found" });
        emit({ ...base, status: "read", headline: r.headline });
        selected.push(r);
      }
      return;
    }
    if (!r) emit({ ...base, status: "failed" });
    else if (!ok(r)) emit({ ...base, status: "failed", note: "Not a direct substitute. Skipped." });
    else {
      emit({ ...base, status: "read", headline: r.headline });
      selected.push(r);
    }
  });
  const skipped = reached.filter((r) => !ok(r)).length;
  if (skipped) console.warn(`[market] skipped ${skipped} non-direct competitor site(s)`);

  // Phase 2: Deep symmetrical crawl (/pricing + /features) ONLY on verified direct competitors.
  const comps: CompetitorRead[] = selected.length
    ? await Promise.all(selected.map((c) => enrichVerifiedCompetitor(c)))
    : [];

  if (comps.length) step(`Found ${comps.length} verified competitor${comps.length === 1 ? "" : "s"}`, "ok", comps.map((c) => c.name).join(", "));
  for (const c of comps) {
    const s = c.signals;
    const priceLabel = formatPriceRange(s.pricing, s.freeOffer, s.hasPricingPage);
    const pathsLabel = c.pagesRead.length > 1 ? ` (${c.pagesRead.join(" + ")})` : "";
    step(
      `Reading ${c.name}${pathsLabel}`,
      "ok",
      `${q(c.headline, 60)} · ${
        c.pricingUnreadable
          ? "pricing page not readable"
          : priceLabel
            ? priceLabel === "On pricing page"
              ? "pricing page"
              : `pricing: ${priceLabel}`
            : "no prices shown"
      } · ${s.freeOffer ? "free plan" : "no free plan"}`,
    );
  }
  if (comps.length) step("Comparing your page with theirs, side by side", "info", `You vs ${comps.map((c) => c.name).join(", ")}`);

  const canMineIntel = intelEnabled() && comps.length > 0;
  const intelPromise = canMineIntel ? mineCompetitorComplaints(comps) : Promise.resolve([]);
  if (canMineIntel) step("Scanning user complaints about your competitors", "info", "Reddit, Hacker News & G2");

  // 3. The verdict: visual inspection, page roast and business roast
  const captured = await capturePromise.catch(() => null);
  if (captured) {
    const views = [captured.desktop ? "desktop (1440×900)" : "", captured.mobile ? "mobile (390×844)" : ""].filter(Boolean).join(" & ");
    step("Captured above-the-fold screenshots", "ok", views);
  }
  step("Roasting the idea", "info", "Problem, timing, money, moat, distribution");
  step("Mapping your features against theirs", "info");
  step("Digging through the startup graveyard", "info", "Who tried this before and didn't make it");
  step("Scoring design, trust, positioning and revenue", "info");
  step("Hunting for blind spots", "info", "The things you stopped seeing");
  let visualAudit: VisualAudit | null = null;
  const runPageAnalysis = async () => {
    if (captured && (captured.desktop || captured.mobile)) {
      step("Inspecting desktop & mobile hero", "info", "Checking visual hierarchy, CTA visibility and mobile polish");
      visualAudit = await analyzeVisuals(captured, { domain: host, h1: h.h1[0], primaryCta: h.ctas[0] });
      if (visualAudit) {
        step(
          "Visual hero inspection complete",
          visualAudit.ctaVisibleWithoutScroll ? "ok" : "warn",
          `${visualAudit.ctaVisibleWithoutScroll ? "Primary CTA visible above the fold" : "Primary CTA pushed below the fold"}${visualAudit.mobileIssues.length ? ` · ${visualAudit.mobileIssues.length} mobile issue${visualAudit.mobileIssues.length === 1 ? "" : "s"}` : ""}`,
        );
      }
    }
    return analyze(crawl, comps, market, visualAudit);
  };
  const runStrategy = async () => {
    const intel = await intelPromise.catch(() => []);
    if (intel.length) {
      const total = intel.reduce((n, x) => n + x.snippets.length, 0);
      step(
        "Mined real competitor complaints",
        "ok",
        `${total} post${total === 1 ? "" : "s"} across ${intel.length} competitor${intel.length === 1 ? "" : "s"}`,
      );
    }
    return strategize(crawl, comps, market, intel);
  };
  const [analysis, strategy] = await Promise.all([runPageAnalysis(), runStrategy()]);
  step(
    "Graveyard checked",
    strategy.graveyard.length || strategy.categoryTraps.length ? "ok" : "info",
    (strategy.graveyard.length
      ? `${strategy.graveyard.length} confirmed shutdowns to learn from`
      : strategy.categoryTraps.length
        ? `${strategy.categoryTraps.length} category failure traps identified`
        : "No confirmed shutdowns in this exact space") +
      (strategy.graveyardDropped ? ` · ${strategy.graveyardDropped} skipped because they're still running` : ""),
  );
  step("Writing your landing page rewrite", "ok");

  const reportId = newId();
  const ttl = analysis.mode === "demo" ? DEMO_CACHE_TTL : CACHE_TTL;
  const screenshots = await persistScreenshots(reportId, captured, ttl);

  const report: Report = {
    id: reportId,
    url: h.url,
    domain: host,
    createdAt: new Date().toISOString(),
    ...analysis,
    comparison: analysis.comparison.map((c) => {
      const whyWinning = strategy.winners.find((w) => w.domain === c.domain)?.whyWinning;
      const userComplaints = strategy.complaints[c.domain];
      return {
        ...c,
        ...(whyWinning ? { whyWinning } : {}),
        ...(userComplaints?.length ? { userComplaints } : {}),
      };
    }),
    category: market.category,
    competitors: comps.map(({ name, domain, logo, headline, description, signals, pagesRead, pricingUnreadable }) => ({
      name,
      domain,
      logo,
      headline,
      description,
      signals,
      pagesRead,
      ...(pricingUnreadable ? { pricingUnreadable: true } : {}),
    })),
    trace,
    selfSignals: signalsOf(h, pricing?.priceMentions, pricing?.pricingText || pricing?.text || ""),
    idea: strategy.idea,
    features: strategy.features,
    graveyard: strategy.graveyard,
    categoryTraps: strategy.categoryTraps,
    ...(screenshots ? { screenshots } : {}),
    ...(visualAudit ? { visualAudit } : {}),
    baseline: {
      h1: h.h1,
      metaDescription: h.metaDescription || h.ogDescription,
      ctas: h.ctas.slice(0, 8),
      prices: [...new Set([...h.priceMentions, ...(pricing?.priceMentions || [])])].slice(0, 10),
      testimonialSignals: h.testimonialSignals,
      logoImages: h.logoImages,
      hasPrivacy: h.hasPrivacy,
      hasTerms: h.hasTerms,
      hasContact: h.hasContact,
      ogImage: h.ogImage,
      viewport: h.viewport,
      imagesMissingAlt: h.imagesMissingAlt,
      bytes: h.bytes,
    },
    site: {
      title: h.title,
      description: h.metaDescription || h.ogDescription,
      favicon: h.favicon,
      xHandle: h.xHandle,
      pagesCrawled: [
        h.url,
        ...crawl.extraPages.map((p) => p.url),
        ...comps.flatMap((c) => (c.pagesRead.length ? c.pagesRead : ["/"]).map((p) => `https://${c.domain}${p === "/" ? "/" : p}`)),
      ],
      ...(h.h1[0] || h.ogTitle || h.title ? { heroH1: (h.h1[0] || h.ogTitle || h.title).slice(0, 180) } : {}),
      ...(h.firstParagraph || h.metaDescription || h.ogDescription
        ? { heroSubheadline: (h.firstParagraph || h.metaDescription || h.ogDescription).slice(0, 280) }
        : {}),
      ...(h.ctas[0] ? { primaryCta: h.ctas[0].slice(0, 60) } : {}),
    },
  };

  await setJSON(`report:${report.id}`, report);
  await store().set(`cache:${cacheKeyFor(url)}`, report.id, ttl);
  await store().set(`cache:${cacheKeyFor(new URL(h.url))}`, report.id, ttl);
  await store().incr("stats:roasts", 60 * 60 * 24 * 3650);
  emit({ t: "done", id: report.id, overall: report.overall });
  return report;
}

/**
 * Deduplicates concurrent roasts of the same URL on this instance so double-clicks or parallel
 * requests don't crawl and bill the LLM twice.
 */
export async function runOrJoinReport(
  url: URL,
  emit?: Emit,
  fresh = false,
  userCompetitors: string[] = [],
): Promise<{ report: Report; joined: boolean }> {
  const key = userCompetitors.length ? `${cacheKeyFor(url)}::${userCompetitors.join(",")}` : cacheKeyFor(url);
  if (!fresh) {
    const running = inflight.get(key);
    if (running) {
      const report = await running;
      if (emit) replay(report, emit);
      return { report, joined: true };
    }
  }
  const promise = createReport(url.toString(), emit, userCompetitors);
  inflight.set(key, promise);
  try {
    return { report: await promise, joined: false };
  } finally {
    if (inflight.get(key) === promise) inflight.delete(key);
  }
}

export interface Purchase {
  sessionId: string;
  reportId: string;
  email: string | null;
  amount: number | null;
  createdAt: string;
}

const TEN_YEARS = 60 * 60 * 24 * 3650;

export const buyerKey = (reportId: string, email: string) => `buyer:${reportId}:${email.trim().toLowerCase()}`;

export async function recordBuyerAccess(reportId: string, email: string | null | undefined): Promise<void> {
  const clean = (email || "").trim().toLowerCase();
  if (!clean || !isValidId(reportId)) return;
  await store().set(buyerKey(reportId, clean), "1", TEN_YEARS);
}

export async function hasBuyerAccess(reportId: string, email: string): Promise<boolean> {
  const clean = email.trim().toLowerCase();
  if (!clean || !isValidId(reportId)) return false;
  return (await store().get(buyerKey(reportId, clean))) === "1";
}

export async function isReportPaid(reportId: string): Promise<boolean> {
  if (!isValidId(reportId)) return false;
  return (await store().get(`paid:${reportId}`)) === "1";
}

/** Records a purchase atomically once, marks the report paid, indexes buyer access for 10 years, and refreshes its cache TTL. */
export async function recordPurchase(p: Purchase): Promise<boolean> {
  if (p.email) await recordBuyerAccess(p.reportId, p.email);
  if (isValidId(p.reportId)) {
    await store().set(`paid:${p.reportId}`, "1", TEN_YEARS);
    const report = await getReport(p.reportId);
    if (report) await refreshReportCache(report);
  }
  const key = `purchase:${p.sessionId}`;
  const first = await store().setNX(key, JSON.stringify(p), TEN_YEARS);
  if (!first) return false;
  await store().incr("stats:purchases", TEN_YEARS);
  return true;
}
