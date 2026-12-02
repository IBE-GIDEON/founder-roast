import "server-only";
import type { CompetitorRead } from "./competitors";
import type { CrawlResult } from "./crawl";

/**
 * Post-LLM Price Grounding Guard.
 * Ensures no AI-generated text ever surfaces a currency price ($X, €X, £X) hallucinated from
 * training memory rather than grounded in the actual crawled startup or competitor pages.
 */

// Matches product currency prices ($49, $4.08/mo, €29/month, £1,200/yr) while ignoring funding ($19M, $2B, $500k).
const CURRENCY_TOKEN_RE =
  /([$€£])\s?(\d[\d,]*(?:\.\d+)?)(?![\d,.])(?!\s?(?:k|m|mm|mn|b|bn|million|billion|trillion)\b)(?:\s?\/\s?(?:mo|month|yr|year|wk|week|user|seat))?/gi;

// Captures a price together with an optional surrounding prepositional/parenthetical clause for clean removal.
const PRICE_CLAUSE_RE =
  /(?:\s*\((?:[^()]{0,36}?[$€£]\s?\d[\d,]*(?:\.\d+)?[^()]{0,24}?)\))|(?:\s*(?:starting\s+at|starts?\s+at|from|priced\s+at|at|for|of|around|about)\s+([$€£]\s?\d[\d,]*(?:\.\d+)?(?:\s?\/\s?(?:mo|month|yr|year|wk|week|user|seat))?(?:\s*(?:per\s+(?:month|mo|year|yr|user|seat)|monthly|annually|a\s+month))?))|([$€£]\s?\d[\d,]*(?:\.\d+)?(?:\s?\/\s?(?:mo|month|yr|year|wk|week|user|seat))?)/gi;

function normalizeKey(symbol: string, rawNum: string): string | null {
  const num = Number(rawNum.replace(/,/g, ""));
  if (!Number.isFinite(num) || num < 0) return null;
  const formatted = Number.isInteger(num) ? String(num) : String(Number(num.toFixed(2)));
  return `${symbol}${formatted}`;
}

function addTokensFromText(text: string | null | undefined, out: Set<string>) {
  if (!text) return;
  for (const m of text.matchAll(CURRENCY_TOKEN_RE)) {
    const key = normalizeKey(m[1], m[2]);
    if (key) out.add(key);
  }
}

/** Builds the set of all verified currency prices actually observed in pricing sections / pricing pages. */
export function collectAllowedPrices(c: CrawlResult, comps: CompetitorRead[] = []): Set<string> {
  const allowed = new Set<string>();
  const h = c.home;

  for (const p of h.priceMentions) addTokensFromText(p, allowed);
  addTokensFromText(h.pricingText, allowed);
  for (const ep of c.extraPages) {
    if (ep.kind !== "pricing") continue;
    for (const p of ep.priceMentions) addTokensFromText(p, allowed);
    addTokensFromText(ep.pricingText || ep.text, allowed);
  }

  let anyFree = /\bfree\b/i.test(h.bodyText) || /\bfree\b/i.test(h.pricingText);
  for (const cp of comps) {
    for (const p of cp.priceMentions) addTokensFromText(p, allowed);
    addTokensFromText(cp.pricingText, allowed);
    if (cp.signals?.freeOffer) anyFree = true;
  }
  if (anyFree) {
    allowed.add("$0");
    allowed.add("€0");
    allowed.add("£0");
  }
  return allowed;
}

/** Returns any ungrounded currency price tokens found in `text` (excluding `[bracketed]` placeholders and funding figures). */
export function findUngroundedPrices(text: string, allowed: Set<string>): string[] {
  if (!text) return [];
  // Ignore bracketed placeholders like [$X/mo] or [$19].
  const clean = text.replace(/\[[^\]]*\]/g, " ");
  const bad: string[] = [];
  for (const m of clean.matchAll(CURRENCY_TOKEN_RE)) {
    const key = normalizeKey(m[1], m[2]);
    if (key && !allowed.has(key)) bad.push(m[0].trim());
  }
  return bad;
}

/**
 * Strips any hallucinated currency price clauses from `text` while keeping all verified prices intact.
 * Returns the cleaned text and the list of stripped ungrounded tokens.
 */
export function sanitizeUngroundedPrices(text: string, allowed: Set<string>): { text: string; stripped: string[] } {
  const ungrounded = findUngroundedPrices(text, allowed);
  if (!ungrounded.length) return { text, stripped: [] };

  const stripped: string[] = [];
  const replaced = text.replace(PRICE_CLAUSE_RE, (full, _g1, _g2, offset) => {
    // Never touch bracketed placeholders like [$X].
    const before = text.slice(Math.max(0, offset - 2), offset);
    if (before.includes("[")) return full;
    const badInside = findUngroundedPrices(full, allowed);
    if (!badInside.length) return full;
    stripped.push(...badInside);
    return "";
  });

  const tidied = replaced
    .replace(/\(\s*\)/g, "")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([,.;:])\s*([,.;:])+/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

  return { text: tidied, stripped };
}
