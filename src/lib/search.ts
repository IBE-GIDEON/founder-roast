import "server-only";

/**
 * Lightweight live web search for real, currently-active direct competitors.
 * Supports Serper, Brave Search, and Tavily via SEARCH_API_KEY (or BRAVE_SEARCH_API_KEY).
 * Returns empty results gracefully when unset or if the search provider fails.
 */

export interface WebSearchResult {
  url: string;
  domain: string;
  title: string;
  snippet: string;
}

export interface SearchCandidate {
  name: string;
  domain: string;
  why: string;
  source: "search";
}

type SearchProvider = "serper" | "brave" | "tavily" | "custom";

interface SearchConfig {
  provider: SearchProvider;
  url: string;
  key: string;
}

const SERPER_URL = "https://google.serper.dev/search";
const BRAVE_URL = "https://api.search.brave.com/res/v1/web/search";
const TAVILY_URL = "https://api.tavily.com/search";
const TIMEOUT_MS = 7_000;

export function resolveSearchConfig(): SearchConfig | null {
  const explicitProvider = (process.env.SEARCH_PROVIDER || "").trim().toLowerCase();
  const explicitUrl = (process.env.SEARCH_API_URL || "").trim();
  const braveKey = (process.env.BRAVE_SEARCH_API_KEY || "").trim();
  const key = (process.env.SEARCH_API_KEY || braveKey).trim();
  if (!key) return null;

  if (explicitUrl) {
    try {
      const parsed = new URL(explicitUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    } catch {
      return null;
    }
    const provider: SearchProvider =
      explicitProvider === "tavily" || /tavily\.com/i.test(explicitUrl)
        ? "tavily"
        : explicitProvider === "brave" || /brave\.com/i.test(explicitUrl)
          ? "brave"
          : explicitProvider === "serper" || /serper\.dev/i.test(explicitUrl)
            ? "serper"
            : "custom";
    return { provider, url: explicitUrl, key };
  }

  if (explicitProvider === "brave" || (!process.env.SEARCH_API_KEY && braveKey) || (!explicitProvider && key.startsWith("BSA"))) {
    return { provider: "brave", url: BRAVE_URL, key };
  }
  if (explicitProvider === "tavily" || (!explicitProvider && key.startsWith("tvly-"))) {
    return { provider: "tavily", url: TAVILY_URL, key };
  }
  return { provider: "serper", url: SERPER_URL, key };
}

export const searchEnabled = () => resolveSearchConfig() !== null;

const AGGREGATOR_DOMAINS = new Set([
  "g2.com",
  "capterra.com",
  "getapp.com",
  "softwareadvice.com",
  "trustradius.com",
  "trustpilot.com",
  "producthunt.com",
  "reddit.com",
  "medium.com",
  "substack.com",
  "youtube.com",
  "youtu.be",
  "wikipedia.org",
  "alternativeto.net",
  "sourceforge.net",
  "slashdot.org",
  "slant.co",
  "saasworthy.com",
  "crozdesk.com",
  "featuredcustomers.com",
  "linkedin.com",
  "x.com",
  "twitter.com",
  "facebook.com",
  "instagram.com",
  "tiktok.com",
  "github.com",
  "gitlab.com",
  "quora.com",
  "forbes.com",
  "techcrunch.com",
  "theverge.com",
  "pcmag.com",
  "techradar.com",
  "zdnet.com",
  "cnet.com",
  "wired.com",
  "businessinsider.com",
  "mashable.com",
  "lifehacker.com",
  "makeuseof.com",
  "howtogeek.com",
  "tomsguide.com",
  "digitaltrends.com",
  "9to5mac.com",
  "macrumors.com",
  "appleinsider.com",
  "setapp.com",
  "toolify.ai",
  "theresanaiforthat.com",
  "futurepedia.io",
  "topai.tools",
  "aitoolsdirectory.com",
  "stackshare.io",
  "cbinsights.com",
  "crunchbase.com",
  "pitchbook.com",
  "tracxn.com",
  "similarweb.com",
  "semrush.com",
  "ahrefs.com",
  "dev.to",
  "hashnode.dev",
  "indiehackers.com",
  "betalist.com",
  "news.ycombinator.com",
  "ycombinator.com",
  "apps.apple.com",
  "play.google.com",
  "chromewebstore.google.com",
  "apple.com",
  "google.com",
  "bing.com",
  "amazon.com",
  "npmjs.com",
  "pypi.org",
]);

const BLOG_LISTICLE_PATH_RE = /\/(blog|articles|guides|resources|learn|news|reviews|best-|top-|alternatives)/i;

const VALID_TLD_RE =
  /^(com|io|ai|app|co|dev|so|sh|me|net|org|gg|to|cc|xyz|tech|cloud|tools|software|studio|design|work|pro|run|vc|hq|us|uk|de|fr|ca|au|eu|ch|nl|se|no|fi|dk|jp|sg|in|nz|is|it|es|pl|cz|at|be|ie|pt|tv|fm|video|email|chat|page|site|online|store|shop|agency|digital|systems|solutions|labs|works|space|world|one|link|live|build|code|data|bot|team|inc|ly|am|pm|gl)$/i;

export function normalizeDomain(raw: string): string | null {
  const s = (raw || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split(/[/?#\s:,;)]/)[0]
    .replace(/\.+$/, "");
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s)) return null;
  const parts = s.split(".");
  const tld = parts[parts.length - 1];
  if (!VALID_TLD_RE.test(tld)) return null;
  // Reduce multi-label subdomains like docs.foo.com -> foo.com (preserve co.uk / com.au).
  if (parts.length >= 3) {
    const secondLast = parts[parts.length - 2];
    if (["co", "com", "org", "net", "gov", "ac"].includes(secondLast) && tld.length === 2) {
      return parts.slice(-3).join(".");
    }
    return parts.slice(-2).join(".");
  }
  return s;
}

export function isAggregatorDomain(domain: string, fullUrl?: string): boolean {
  const d = domain.toLowerCase().replace(/^www\./, "");
  for (const agg of AGGREGATOR_DOMAINS) {
    if (d === agg || d.endsWith(`.${agg}`)) return true;
  }
  if (fullUrl) {
    try {
      const u = new URL(fullUrl);
      // Major SaaS content-marketing listicles (e.g. zapier.com/blog/best-...) are aggregators, not rivals.
      if (
        BLOG_LISTICLE_PATH_RE.test(u.pathname) &&
        /(zapier\.com|hubspot\.com|shopify\.com|atlassian\.com|monday\.com|asana\.com|clickup\.com|notion\.so|notion\.com|buffer\.com|hootsuite\.com|mailchimp\.com|canva\.com|figma\.com|stripe\.com|intercom\.com|zendesk\.com|salesforce\.com)$/i.test(
          d,
        )
      ) {
        return true;
      }
    } catch {}
  }
  return false;
}

/** Extracts explicit product domains mentioned inside search titles/snippets (e.g. "Paste (pasteapp.io)"). */
export function extractProductDomainsFromText(text: string): string[] {
  if (!text) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  const re = /\b(?:https?:\/\/)?(?:www\.)?([a-z0-9][a-z0-9-]{1,35}\.[a-z]{2,12})\b/gi;
  for (const m of text.matchAll(re)) {
    const raw = m[1];
    // Skip email addresses (foo@bar.com) and version/decimal strings.
    const idx = m.index ?? 0;
    if (idx > 0 && text[idx - 1] === "@") continue;
    const dom = normalizeDomain(raw);
    if (!dom || seen.has(dom) || isAggregatorDomain(dom)) continue;
    seen.add(dom);
    out.push(dom);
  }
  return out;
}

function cleanText(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function brandFromTitleOrDomain(title: string, domain: string): string {
  const first = (title || "").split(/\s*[|–—:·]\s+|\s+-\s+/)[0].trim();
  if (first && first.length >= 2 && first.length <= 32 && !/\b(best|top|\d+\s+best|alternatives?|vs\.?|review|pricing)\b/i.test(first)) {
    return first;
  }
  const stem = domain.split(".")[0] || domain;
  return stem.charAt(0).toUpperCase() + stem.slice(1);
}

function parseResults(provider: SearchProvider, payload: unknown, maxResults: number): WebSearchResult[] {
  if (!payload || typeof payload !== "object") return [];
  const obj = payload as Record<string, unknown>;
  let rawList: unknown[] = [];
  if (provider === "brave") {
    const web = obj.web as Record<string, unknown> | undefined;
    rawList = Array.isArray(web?.results) ? web.results : [];
  } else if (Array.isArray(obj.organic)) {
    rawList = obj.organic;
  } else if (Array.isArray(obj.results)) {
    rawList = obj.results;
  }

  const out: WebSearchResult[] = [];
  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const rawUrl = typeof row.url === "string" ? row.url : typeof row.link === "string" ? row.link : "";
    if (!rawUrl) continue;
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") continue;
    } catch {
      continue;
    }
    const domain = normalizeDomain(parsed.hostname);
    if (!domain) continue;
    out.push({
      url: parsed.toString(),
      domain,
      title: cleanText(row.title, 140),
      snippet: cleanText(row.snippet ?? row.description ?? row.content, 280),
    });
    if (out.length >= maxResults) break;
  }
  return out;
}

export async function webSearch(query: string, maxResults = 8): Promise<WebSearchResult[]> {
  const cfg = resolveSearchConfig();
  if (!cfg || !query.trim()) return [];

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    let res: Response;
    if (cfg.provider === "brave") {
      const u = new URL(cfg.url);
      u.searchParams.set("q", query);
      u.searchParams.set("count", String(Math.min(20, maxResults)));
      res = await fetch(u.toString(), {
        method: "GET",
        headers: { Accept: "application/json", "X-Subscription-Token": cfg.key },
        signal: ctrl.signal,
        cache: "no-store",
      });
    } else if (cfg.provider === "tavily") {
      res = await fetch(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${cfg.key}` },
        body: JSON.stringify({
          api_key: cfg.key,
          query,
          search_depth: "basic",
          max_results: maxResults,
          include_answer: false,
          include_raw_content: false,
        }),
        signal: ctrl.signal,
        cache: "no-store",
      });
    } else if (cfg.provider === "serper") {
      res = await fetch(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-KEY": cfg.key },
        body: JSON.stringify({ q: query, num: maxResults }),
        signal: ctrl.signal,
        cache: "no-store",
      });
    } else {
      res = await fetch(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${cfg.key}`, "X-API-KEY": cfg.key },
        body: JSON.stringify({ query, q: query, max_results: maxResults, num: maxResults }),
        signal: ctrl.signal,
        cache: "no-store",
      });
    }
    if (!res.ok) {
      console.warn("[search]", cfg.provider, "HTTP", res.status);
      return [];
    }
    const json = (await res.json()) as unknown;
    return parseResults(cfg.provider, json, maxResults);
  } catch (e) {
    console.warn("[search]", cfg.provider, (e as Error).message);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Extracts and ranks live direct-competitor candidate domains from web search results,
 * filtering out aggregators/directories while harvesting product domains mentioned inside snippets.
 */
export function extractCandidatesFromSearchResults(
  results: WebSearchResult[],
  ownDomain: string,
  maxCandidates = 10,
): SearchCandidate[] {
  const own = normalizeDomain(ownDomain) || ownDomain.toLowerCase().replace(/^www\./, "");
  const byDomain = new Map<string, { candidate: SearchCandidate; hits: number; direct: boolean }>();

  const record = (domain: string, name: string, why: string, direct: boolean) => {
    if (!domain || domain === own || domain.endsWith(`.${own}`) || own.endsWith(`.${domain}`)) return;
    if (isAggregatorDomain(domain)) return;
    const prev = byDomain.get(domain);
    if (prev) {
      prev.hits += direct ? 2 : 1;
      if (direct && !prev.direct) {
        prev.direct = true;
        prev.candidate = { name, domain, why: why || prev.candidate.why, source: "search" };
      }
      return;
    }
    byDomain.set(domain, {
      candidate: { name: name.slice(0, 40), domain, why: (why || "Found via live search").slice(0, 120), source: "search" },
      hits: direct ? 2 : 1,
      direct,
    });
  };

  for (const r of results) {
    if (!isAggregatorDomain(r.domain, r.url)) {
      record(r.domain, brandFromTitleOrDomain(r.title, r.domain), r.snippet || r.title, true);
    }
    for (const dom of extractProductDomainsFromText(`${r.title} ${r.snippet}`)) {
      record(dom, brandFromTitleOrDomain("", dom), r.snippet || r.title, false);
    }
  }

  return [...byDomain.values()]
    .sort((a, b) => b.hits - a.hits || Number(b.direct) - Number(a.direct))
    .slice(0, maxCandidates)
    .map((x) => x.candidate);
}

/**
 * Searches the live web for direct competitors using category/audience/brand-alternative queries.
 * Returns [] gracefully when SEARCH_API_KEY is unset.
 */
export async function searchCompetitorCandidates(opts: {
  companyName: string;
  ownDomain: string;
  category: string;
  audience?: string;
  coreJob?: string;
  queries?: string[];
  searchFn?: typeof webSearch;
}): Promise<SearchCandidate[]> {
  const searchFn = opts.searchFn ?? webSearch;
  if (!opts.searchFn && !searchEnabled()) return [];

  const clean = (s: string) => s.replace(/["\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  const cat = clean(opts.category || opts.coreJob || "");
  const aud = clean(opts.audience || "");
  const brand = clean(opts.companyName || "");

  const defaults = [
    cat ? `best ${cat} tools` : "",
    cat && aud ? `${cat} for ${aud} alternatives` : cat ? `${cat} alternatives` : "",
    brand ? `"${brand}" alternatives OR vs` : "",
  ].filter(Boolean);

  const rawQueries = [...(opts.queries || []).map(clean).filter(Boolean), ...defaults];
  const seenQ = new Set<string>();
  const queries: string[] = [];
  for (const q of rawQueries) {
    const k = q.toLowerCase();
    if (seenQ.has(k)) continue;
    seenQ.add(k);
    queries.push(q);
    if (queries.length >= 3) break;
  }
  if (!queries.length) return [];

  const batches = await Promise.all(queries.map((q) => searchFn(q, 8)));
  return extractCandidatesFromSearchResults(batches.flat(), opts.ownDomain, 10);
}
