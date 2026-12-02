/**
 * Isomorphic helpers for sorting and formatting verified pricing tiers cleanly.
 */

const UNIT_RE = /\s?\/\s?(mo|month|yr|year|user|seat)\b/i;
const PARSE_RE = /^([$€£])\s?(\d[\d,]*(?:\.\d+)?)(.*)$/;

export interface ParsedPrice {
  raw: string;
  currency: string;
  amount: number;
  unit: string;
}

export function parsePriceToken(token: string): ParsedPrice | null {
  const clean = (token || "").replace(/\s+/g, " ").trim();
  const m = clean.match(PARSE_RE);
  if (!m) return null;
  const amount = Number(m[2].replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount < 0) return null;
  const unitMatch = m[3].match(UNIT_RE);
  const unit = unitMatch ? `/${unitMatch[1].toLowerCase().replace(/^month$/, "mo").replace(/^year$/, "yr")}` : "";
  return { raw: `${m[1]}${m[2]}${unit}`, currency: m[1], amount, unit };
}

export const hasBillingUnit = (token: string) => UNIT_RE.test(token || "");

/**
 * Deduplicates and sorts price tokens numerically ascending ($0 / lowest paid → highest paid),
 * keeping up to `max` tiers (default 4). Prefers tokens with explicit billing units when tied.
 */
export function sortPrices(raw: string[], max = 4): string[] {
  const byKey = new Map<string, ParsedPrice>();
  for (const r of raw) {
    const p = parsePriceToken(r);
    if (!p) continue;
    const key = `${p.currency}:${p.amount}`;
    const existing = byKey.get(key);
    if (!existing || (!existing.unit && p.unit)) {
      byKey.set(key, p);
    }
  }
  return [...byKey.values()]
    .sort((a, b) => a.amount - b.amount || a.currency.localeCompare(b.currency))
    .slice(0, max)
    .map((p) => p.raw);
}

function fmtAmount(currency: string, amount: number): string {
  if (Number.isInteger(amount)) return `${currency}${amount.toLocaleString("en-US")}`;
  return `${currency}${amount.toFixed(2).replace(/0$/, "")}`;
}

/**
 * Formats extracted pricing tiers into a concise range for the Page vs page table & trace:
 * - Multiple tiers (e.g. [$0, $4.08, $9]) -> "Free · $4.08–$9"
 * - Multiple paid tiers (e.g. [$9/mo, $29/mo, $99/mo]) -> "$9–$99/mo"
 * - Single unverified bare number (no billing unit) when a /pricing page exists -> "On pricing page"
 */
export function formatPriceRange(pricing: string[], freeOffer: boolean, hasPricingPage = false): string | null {
  const parsed = sortPrices(pricing, 8)
    .map(parsePriceToken)
    .filter((p): p is ParsedPrice => !!p);

  if (!parsed.length) return hasPricingPage ? "On pricing page" : null;

  const hasZero = parsed.some((p) => p.amount === 0);
  const paid = parsed.filter((p) => p.amount > 0);
  const showFree = hasZero || freeOffer;

  if (!paid.length) return "Free";

  // Single price with no billing unit while a /pricing page exists: prefer "On pricing page" over risking a stray number.
  if (paid.length === 1 && !hasZero && !paid[0].unit && hasPricingPage) {
    return "On pricing page";
  }

  const first = paid[0];
  const last = paid[paid.length - 1];
  const sameCurrency = first.currency === last.currency;
  const sharedUnit = first.unit && first.unit === last.unit ? first.unit : paid.length === 1 ? first.unit : "";

  let range: string;
  if (paid.length === 1 || first.amount === last.amount) {
    range = `${fmtAmount(first.currency, first.amount)}${first.unit}`;
  } else if (sameCurrency) {
    range = `${fmtAmount(first.currency, first.amount)}–${fmtAmount(last.currency, last.amount)}${sharedUnit}`;
  } else {
    range = `${fmtAmount(first.currency, first.amount)}${first.unit}–${fmtAmount(last.currency, last.amount)}${last.unit}`;
  }

  return showFree ? `Free · ${range}` : range;
}
