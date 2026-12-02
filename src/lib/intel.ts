import "server-only";

/**
 * Competitor complaint mining via a lightweight search API (Tavily or Serper).
 * Configured with SEARCH_API_KEY (plus optional SEARCH_PROVIDER / SEARCH_API_URL).
 * Returns empty results gracefully when unset or if the search provider fails.
 */

export interface ComplaintSnippet {
  snippet: string;
  title?: string;
  sourceUrl: string;
  source: "reddit" | "hn" | "g2" | "web";
}

export interface CompetitorIntel {
  domain: string;
  name: string;
  snippets: ComplaintSnippet[];
}

const TAVILY_URL = "https://api.tavily.com/search";
const SERPER_URL = "https://google.serper.dev/search";
const TIMEOUT_MS = 10_000;
const MAX_SNIPPETS = 5;
const MAX_COMPETITORS = 4;

interface SearchConfig {
  provider: "tavily" | "serper" | "custom";
  url: string;
  key: string;
}

function resolveSearchConfig(): SearchConfig | null {
  const key = (process.env.SEARCH_API_KEY || "").trim();
  if (!key) return null;

  const explicitProvider = (process.env.SEARCH_PROVIDER || "").trim().toLowerCase();
  const explicitUrl = (process.env.SEARCH_API_URL || "").trim();

  if (explicitUrl) {
    try {
      const parsed = new URL(explicitUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    } catch {
      return null;
    }
    const provider: SearchConfig["provider"] =
      explicitProvider === "tavily" || /tavily\.com/i.test(explicitUrl)
        ? "tavily"
        : explicitProvider === "serper" || /serper\.dev/i.test(explicitUrl)
          ? "serper"
          : "custom";
    return { provider, url: explicitUrl, key };
  }

  if (explicitProvider === "tavily" || (!explicitProvider && key.startsWith("tvly-"))) {
    return { provider: "tavily", url: TAVILY_URL, key };
  }

  return { provider: "serper", url: SERPER_URL, key };
}

export const intelEnabled = () => resolveSearchConfig() !== null;

export function buildComplaintQuery(competitorName: string): string {
  const clean = competitorName.replace(/["\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  return `"${clean}" (hate OR pricing OR slow OR switching OR alternative) (site:reddit.com OR site:news.ycombinator.com OR site:g2.com)`;
}

function classifySource(rawUrl: string): ComplaintSnippet["source"] {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    if (host === "reddit.com" || host.endsWith(".reddit.com")) return "reddit";
    if (host === "news.ycombinator.com") return "hn";
    if (host === "g2.com" || host.endsWith(".g2.com")) return "g2";
  } catch {}
  return "web";
}

function safeHttpUrl(v: unknown): string | null {
  if (typeof v !== "string" || !v.trim()) return null;
  try {
    const u = new URL(v.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    u.hash = "";
    return u.toString();
  } catch {
    return null;
  }
}

const cleanText = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

function extractSnippets(payload: unknown): ComplaintSnippet[] {
  if (!payload || typeof payload !== "object") return [];
  const obj = payload as Record<string, unknown>;
  const rawList = Array.isArray(obj.results)
    ? obj.results
    : Array.isArray(obj.organic)
      ? obj.organic
      : [];

  const seen = new Set<string>();
  const out: ComplaintSnippet[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const sourceUrl = safeHttpUrl(row.url ?? row.link);
    if (!sourceUrl) continue;

    const dedupeKey = sourceUrl.replace(/\/+$/, "").toLowerCase();
    if (seen.has(dedupeKey)) continue;

    const title = cleanText(row.title, 120);
    const snippet = cleanText(row.content ?? row.snippet ?? row.description, 280);
    if (!snippet && !title) continue;

    seen.add(dedupeKey);
    out.push({
      snippet: snippet || title,
      ...(title ? { title } : {}),
      sourceUrl,
      source: classifySource(sourceUrl),
    });

    if (out.length >= MAX_SNIPPETS) break;
  }

  return out;
}

async function queryOne(cfg: SearchConfig, comp: { name: string; domain: string }): Promise<CompetitorIntel> {
  const query = buildComplaintQuery(comp.name);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);

  try {
    let headers: Record<string, string>;
    let body: Record<string, unknown>;

    if (cfg.provider === "tavily") {
      headers = { "Content-Type": "application/json", Authorization: `Bearer ${cfg.key}` };
      body = {
        api_key: cfg.key,
        query,
        search_depth: "basic",
        max_results: MAX_SNIPPETS + 1,
        include_domains: ["reddit.com", "news.ycombinator.com", "g2.com"],
        include_answer: false,
        include_raw_content: false,
      };
    } else if (cfg.provider === "serper") {
      headers = { "Content-Type": "application/json", "X-API-KEY": cfg.key };
      body = { q: query, num: MAX_SNIPPETS + 1 };
    } else {
      headers = { "Content-Type": "application/json", Authorization: `Bearer ${cfg.key}`, "X-API-KEY": cfg.key };
      body = { query, q: query, max_results: MAX_SNIPPETS + 1, num: MAX_SNIPPETS + 1 };
    }

    const res = await fetch(cfg.url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: ctrl.signal,
      cache: "no-store",
    });
    if (!res.ok) {
      console.warn("[intel]", cfg.provider, comp.domain, "HTTP", res.status);
      return { domain: comp.domain, name: comp.name, snippets: [] };
    }

    const json = (await res.json()) as unknown;
    return { domain: comp.domain, name: comp.name, snippets: extractSnippets(json) };
  } catch (e) {
    console.warn("[intel]", cfg.provider, comp.domain, (e as Error).message);
    return { domain: comp.domain, name: comp.name, snippets: [] };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Mines up to 5 external user-complaint snippets (Reddit, Hacker News, G2) per top competitor.
 * Returns [] gracefully when SEARCH_API_KEY is unset or queries fail.
 */
export async function mineCompetitorComplaints(comps: { name: string; domain: string }[]): Promise<CompetitorIntel[]> {
  const cfg = resolveSearchConfig();
  if (!cfg || !comps.length) return [];

  const targets = comps.slice(0, MAX_COMPETITORS).filter((c) => c.name.trim() && c.domain.trim());
  if (!targets.length) return [];

  const results = await Promise.all(targets.map((c) => queryOne(cfg, c)));
  return results.filter((r) => r.snippets.length > 0);
}
