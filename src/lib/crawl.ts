import "server-only";
import { lookup, Resolver } from "node:dns/promises";
import net from "node:net";
import * as cheerio from "cheerio";
import { Agent, fetch as ufetch } from "undici";

export class CrawlError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36 FounderRoast/1.0";
const MAX_BYTES = 2_500_000;
const TIMEOUT_MS = 12_000;

// ── URL normalisation ────────────────────────────────────────────────

export function normalizeUrl(input: string): URL {
  let raw = (input || "").trim();
  if (!raw) throw new CrawlError("Paste your startup's URL.");
  if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new CrawlError("That doesn't look like a URL.");
  }
  if (!["http:", "https:"].includes(url.protocol)) throw new CrawlError("Only http and https URLs work.");
  if (url.username || url.password) throw new CrawlError("URLs with credentials aren't allowed.");
  if (url.port && !["80", "443"].includes(url.port)) throw new CrawlError("Only standard web ports are allowed.");
  const host = url.hostname.toLowerCase();
  if (!host.includes(".") || host.endsWith(".local") || host.endsWith(".internal") || host === "localhost") {
    throw new CrawlError("Use your public website address.");
  }
  if (net.isIP(host.replace(/^\[|\]$/g, ""))) throw new CrawlError("Use a domain name, not an IP address.");
  url.hash = "";
  return url;
}

const TRIVIAL_INDEX_RE = /^\/(?:index\.(?:html?|php)|home)$/i;

/**
 * Key used to cache roasts per site: normalized host + path without www, trailing slash,
 * query string, fragment, or trivial index paths (/, /index.html, /index.php, /home).
 */
export function cacheKeyFor(url: URL): string {
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  let p = url.pathname
    .replace(/\/{2,}/g, "/")
    .replace(/\/+$/, "")
    .replace(/\/index\.(?:html?|php)$/i, "")
    .toLowerCase();
  if (!p || p === "/" || TRIVIAL_INDEX_RE.test(p)) p = "";
  return host + p;
}

// ── SSRF guard ───────────────────────────────────────────────────────

function isPrivateIPv4(ip: string): boolean {
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19)) ||
    a >= 224
  );
}

function isPrivateIP(ip: string): boolean {
  const raw = ip.replace(/^\[|\]$/g, "").split("%")[0].toLowerCase();
  if (net.isIPv4(raw)) return isPrivateIPv4(raw);
  if (raw === "::" || raw === "::1" || /^0+(:0+){7}$/.test(raw) || /^0+(:0+){6}:0*1$/.test(raw)) return true;
  if (raw.startsWith("::ffff:")) {
    const mapped = raw.slice(7);
    if (net.isIPv4(mapped)) return isPrivateIPv4(mapped);
    const hex = mapped.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hex) {
      const hi = parseInt(hex[1], 16);
      const lo = parseInt(hex[2], 16);
      return isPrivateIPv4(`${hi >> 8}.${hi & 0xff}.${lo >> 8}.${lo & 0xff}`);
    }
    return true;
  }
  if (raw.startsWith("64:ff9b::")) return true;
  return /^(fc|fd|fe8|fe9|fea|feb|ff)/.test(raw);
}

// Public DNS fallback for when the OS resolver is flaky (common on hotspots and some hosts).
const publicResolver = new Resolver({ timeout: 3000, tries: 2 });
publicResolver.setServers((process.env.DNS_FALLBACK_SERVERS || "1.1.1.1,8.8.8.8").split(",").map((s) => s.trim()));

type Addr = { address: string; family: number };

/** Resolves a hostname and refuses anything that points at a private or internal network. */
async function resolvePublic(hostname: string): Promise<Addr[]> {
  const cleanHost = hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(cleanHost)) {
    if (isPrivateIP(cleanHost)) throw new CrawlError("That address isn't a public website.");
    return [{ address: cleanHost, family: net.isIPv4(cleanHost) ? 4 : 6 }];
  }
  let addrs: Addr[] = [];
  try {
    addrs = await lookup(cleanHost, { all: true });
  } catch {
    const [v4, v6] = await Promise.all([publicResolver.resolve4(cleanHost).catch(() => []), publicResolver.resolve6(cleanHost).catch(() => [])]);
    addrs = [...v4.map((address) => ({ address, family: 4 })), ...v6.map((address) => ({ address, family: 6 }))];
  }
  if (!addrs.length) throw new CrawlError(`We couldn't find ${cleanHost}. Check the spelling?`);
  if (addrs.some((a) => isPrivateIP(a.address))) throw new CrawlError("That address isn't a public website.");
  return addrs;
}

/**
 * Every connection resolves through resolvePublic at connect time, so the IP we validated is the IP we connect to.
 * This closes the DNS-rebinding gap in a check-then-fetch SSRF guard.
 */
const guardedAgent = new Agent({
  connect: {
    lookup: (hostname: string, options: { all?: boolean }, cb: (...args: unknown[]) => void) => {
      resolvePublic(hostname).then(
        (addrs) => (options?.all ? cb(null, addrs) : cb(null, addrs[0].address, addrs[0].family)),
        (err) => cb(err),
      );
    },
  } as never,
});

// ── Fetching ─────────────────────────────────────────────────────────

interface Fetched {
  finalUrl: URL;
  html: string;
  status: number;
  ms: number;
  bytes: number;
}

async function readCapped(res: { body: { getReader(): ReadableStreamDefaultReader<Uint8Array> } | null }): Promise<{ text: string; bytes: number }> {
  const reader = res.body?.getReader();
  if (!reader) return { text: "", bytes: 0 };
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BYTES) {
        await reader.cancel();
        break;
      }
      chunks.push(value);
    }
  } catch {
    // Timed out mid-download (slow site): keep what arrived; the caller decides if it's enough.
  }
  const buf = new Uint8Array(chunks.reduce((n, c) => n + c.byteLength, 0));
  let off = 0;
  for (const c of chunks) {
    buf.set(c, off);
    off += c.byteLength;
  }
  return { text: new TextDecoder("utf-8", { fatal: false }).decode(buf), bytes: total };
}

export async function safeFetch(start: URL, timeoutMs = TIMEOUT_MS): Promise<Fetched> {
  let url = start;
  const t0 = Date.now();
  for (let hop = 0; hop < 6; hop++) {
    await resolvePublic(url.hostname); // fail fast with a friendly message
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    let res: Awaited<ReturnType<typeof ufetch>>;
    try {
      res = await ufetch(url, {
        redirect: "manual",
        signal: ctrl.signal,
        dispatcher: guardedAgent,
        headers: {
          "User-Agent": UA,
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
    } catch (e) {
      clearTimeout(timer);
      if ((e as { cause?: unknown }).cause instanceof CrawlError) throw (e as { cause: CrawlError }).cause;
      const aborted = (e as Error).name === "AbortError";
      throw new CrawlError(aborted ? `${url.hostname} took too long to respond.` : `We couldn't reach ${url.hostname}.`, 422);
    }
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      clearTimeout(timer);
      await res.body?.cancel().catch(() => {});
      let next: URL;
      try {
        next = new URL(res.headers.get("location")!, url);
      } catch {
        throw new CrawlError("The site redirected somewhere odd.", 422);
      }
      if (
        !["http:", "https:"].includes(next.protocol) ||
        next.username ||
        next.password ||
        (next.port && !["80", "443"].includes(next.port))
      ) {
        throw new CrawlError("The site redirected somewhere odd.", 422);
      }
      url = next;
      continue;
    }
    const type = res.headers.get("content-type") || "";
    if (!type.includes("html")) {
      clearTimeout(timer);
      await res.body?.cancel().catch(() => {});
      if (res.status >= 400) {
        return { finalUrl: url, html: "", status: res.status, ms: Date.now() - t0, bytes: 0 };
      }
      throw new CrawlError("That URL isn't a web page.", 422);
    }
    const { text, bytes } = await readCapped(res as never);
    clearTimeout(timer);
    if (text.length < 500 && ctrl.signal.aborted) throw new CrawlError(`${url.hostname} took too long to load.`, 422);
    return { finalUrl: url, html: text, status: res.status, ms: Date.now() - t0, bytes };
  }
  throw new CrawlError("Too many redirects.", 422);
}

// ── Extraction ───────────────────────────────────────────────────────

export interface PageData {
  url: string;
  status: number;
  responseMs: number;
  bytes: number;
  https: boolean;
  lang: string | null;
  title: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: boolean;
  viewport: boolean;
  favicon: string | null;
  xHandle: string | null;
  h1: string[];
  h2: string[];
  h3: string[];
  firstParagraph?: string;
  ctas: string[];
  navLinks: string[];
  bodyText: string;
  /** Full readable text (up to 25,000 chars) kept separate from prompt snippets for deterministic validation. */
  fullText: string;
  wordCount: number;
  images: number;
  imagesMissingAlt: number;
  logoImages: number;
  forms: number;
  emailInputs: number;
  scripts: number;
  stylesheets: number;
  fontFamilies: string[];
  socialLinks: string[];
  hasPrivacy: boolean;
  hasTerms: boolean;
  hasContact: boolean;
  priceMentions: string[];
  /** Extracted text of the actual pricing section or /pricing page (up to 1,500 chars). */
  pricingText: string;
  /** True when prices came from an explicit pricing section or dedicated /pricing page. */
  hasPricingSection: boolean;
  testimonialSignals: number;
  trustPhrases: string[];
  numbers: string[];
  internal: { pricing: string | null; features: string | null; about: string | null };
  /** The site's own "vs", "alternatives" and "compare" links: who it positions itself against. */
  compareLinks: string[];
  /** Company names on logo images (customers, investors, integrations). */
  logoNames: string[];
  likelyJsRendered: boolean;
}

const CTA_RE =
  /\b(get started|start|try|sign ?up|join|book|request|schedule|demo|buy|subscribe|download|install|create|launch|claim|get access|waitlist|contact sales|talk to|roast|audit|analy[sz]e|check|explore|watch|see|view)\b/i;
const NON_CTA_TEXT_RE =
  /\b(cookie|consent|privacy policy|terms of (service|use)|accept all|reject all|decline|manage preferences|dismiss|skip to (main )?content)\b/i;
const BRAND_CHROME_SEL = "header, nav, footer, [role='banner'], [role='navigation'], [role='contentinfo']";
const CTA_SKIP_SEL = `${BRAND_CHROME_SEL}, [class*='cookie' i], [id*='cookie' i], [class*='consent' i], [id*='consent' i], [aria-label*='cookie' i]`;
const LOGO_WALL_HEADING_RE =
  /\b(trusted by|used by|loved by|backed by|teams at|powering|customers include|companies (that )?(use|trust)|as seen (in|on)|featured (in|on))\b/i;
const LOGO_WALL_ATTR_RE =
  /(^|[\s_-])(logo[-_]?(wall|bar|strip|cloud|grid|marquee|list)|customer[-_]?logos?|client[-_]?logos?|partner[-_]?logos?|trusted[-_]?by)($|[\s_-])/i;
const TESTIMONIAL_SUBPART_RE =
  /(^|[\s_-])(author|avatar|name|role|title|meta|byline|header|footer|stars?|rating|icon|img|image|photo|pic|list|grid|wrap|wrapper|section|container|slider|carousel|track|dots|nav|controls|heading|badge|count|score)($|[\s_-])/i;
const QUOTE_TEXT_RE = /["“][^"”]{18,420}["”]/;
const STAR_RATING_RE = /★{3,}|⭐{3,}|\b[45](?:\.\d)?\s*\/\s*5\b|\b5\s*stars?\b/i;
const ATTRIBUTION_RE =
  /(?:—|–|-\s*)[A-Z][a-z]{1,20}(?:\s+[A-Z][a-z.]{1,20})?|\b[A-Z][a-z]{1,20}\s+[A-Z][a-z]{1,20}\b[\s,·•|–—-]{0,12}(?:CEO|CTO|COO|CFO|CMO|VP|SVP|EVP|Head of|Founder|Co-?[Ff]ounder|Director|Manager|Lead|Engineer|Developer|Designer|Architect|Partner|Owner|President|Product|Marketing|Growth|Operations|at\s+[A-Z])/;
/** Prices only: "$49/mo", "€9", but not "$19M raised" or "$2.5 billion processed". */
const PRICE_RE = /[$€£]\s?\d[\d,.]*(?![\d,.])(?!\s?(?:k|m|mm|mn|b|bn|million|billion|trillion)\b)(?:\s?\/\s?(?:mo|month|yr|year|user|seat))?/gi;
const BILLING_UNIT_RE = /\s?\/\s?(?:mo|month|yr|year|user|seat)\b/i;
const BILLING_CONTEXT_RE =
  /\b(per\s+(?:month|mo|year|yr|user|seat|member|workspace)|billed\s+(?:annually|monthly|yearly)|\/\s*(?:mo|month|yr|year|user|seat)|free\s+(?:tier|plan|forever)|starter\s+plan|pro\s+plan|team\s+plan|business\s+plan|starts?\s+at|pricing|monthly|annually|a\s+month)\b/i;
const PRICING_CONTAINER_RE = /pricing|plans|tiers|billing/i;

const TRUST_RE =
  /(trusted by|loved by|used by|backed by|teams at|y combinator|soc ?2|gdpr|hipaa|iso ?27001|pci[- ]dss|money[- ]back guarantee|\d+(\.\d)?\s?\/\s?5|★|⭐|case stud(?:y|ies)|verified reviews?|g2\b|capterra\b|trustpilot\b|product hunt|as seen (in|on)|featured (in|on))/gi;
const NUMBER_RE = /\b\d[\d,.]*\s?(?:k|m|\+|%|x)\+?(?:\s(?:users|customers|teams|companies|founders|downloads|reviews|hours|revenue))?/gi;

export function extractPrices(text: string): string[] {
  // Prices only. "$19M led by NEA" or "$2B processed" are funding and volume figures, not a plan price.
  // A capital K/M/B straight after the digits ("$19MProduct", from joined-up text) is still not a plan price.
  return uniq(
    [...text.matchAll(PRICE_RE)].filter((m) => !/^[KMB]/.test(text.slice((m.index ?? 0) + m[0].length))).map((m) => m[0].replace(/\s+/g, " ").trim()),
    10,
  );
}

/**
 * Fallback homepage price extractor when no explicit pricing section exists:
 * only accepts prices with an explicit billing unit (/mo, /yr, /user, /seat) or nearby billing context.
 * Rejects stray dollar mentions like "$6.50" in hero text, mockups, or testimonials.
 */
export function extractPricesWithBillingContext(text: string): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(PRICE_RE)) {
    const start = m.index ?? 0;
    const token = m[0].replace(/\s+/g, " ").trim();
    if (/^[KMB]/.test(text.slice(start + m[0].length))) continue;
    if (BILLING_UNIT_RE.test(token)) {
      out.push(token);
      continue;
    }
    const window = text.slice(Math.max(0, start - 50), Math.min(text.length, start + m[0].length + 50));
    if (BILLING_CONTEXT_RE.test(window)) out.push(token);
  }
  return uniq(out, 8);
}

/** Strips crossed-out markdown (~~$45~~) and code fences before extracting prices from Jina Reader output. */
export function stripPricingMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/~~[\s\S]*?~~/g, " ");
}

/** Extracts pricing section text + verified prices from a cloned DOM stripped of strikethrough & mockup/demo elements. */
function extractPricingFromDom(html: string, pageUrl: URL, isPricingPage = false): {
  priceMentions: string[];
  pricingText: string;
  hasPricingSection: boolean;
} {
  const $p = cheerio.load(html);
  $p("script, style, noscript, svg, template, iframe, [aria-hidden='true'], [hidden]").remove();
  // Strip crossed-out anchor prices and UI mockup/demo/code widgets before reading prices.
  $p('del, s, strike, [class*="line-through"], [style*="line-through"]').remove();
  $p('code, pre, [class*="mockup" i], [class*="demo" i]').remove();
  $p("br, hr").replaceWith(" ");
  $p("p, div, li, dt, dd, td, th, h1, h2, h3, h4, h5, h6, a, button, label, section, article, header, footer, nav").after(" ");

  const pricingRoute = isPricingPage || /^\/(pricing|plans|billing)(\/|$)/i.test(pageUrl.pathname);

  // Locate explicit pricing containers by id/class or nearest section heading.
  const matchedNodes: unknown[] = [];
  const candidates = $p("section, article, main > div, div[id], div[class]");
  candidates.each((_, el) => {
    const node = $p(el);
    if (node.closest("nav, footer").length) return;
    const idAttr = node.attr("id") || "";
    const clsAttr = node.attr("class") || "";
    const attrHit = PRICING_CONTAINER_RE.test(idAttr) || PRICING_CONTAINER_RE.test(clsAttr);
    let headingHit = false;
    if (!attrHit && (el.tagName === "section" || el.tagName === "article" || idAttr)) {
      const firstHead = node.find("h1, h2, h3").first().text();
      headingHit = PRICING_CONTAINER_RE.test(firstHead);
    }
    if (!attrHit && !headingHit) return;
    // Skip outer page wrappers that hold the whole document.
    const txtLen = clean(node.text()).length;
    if (txtLen < 20 || txtLen > 12_000) return;
    // Skip nested descendants of an already-matched pricing container.
    if (matchedNodes.some((parent) => $p(parent as never).find(el).length > 0)) return;
    matchedNodes.push(el);
  });

  const sectionText = clean(matchedNodes.map((el) => $p(el as never).text()).join(" "));

  if (pricingRoute) {
    $p("nav, header, footer").remove();
    const pageClean = clean($p("main").text() || $p("body").text());
    const source = sectionText.length >= 60 && extractPrices(sectionText).length > 0 ? sectionText : pageClean;
    return {
      priceMentions: extractPrices(source),
      pricingText: source.slice(0, 1500),
      hasPricingSection: true,
    };
  }

  if (sectionText.length >= 40) {
    return {
      priceMentions: extractPrices(sectionText),
      pricingText: sectionText.slice(0, 1500),
      hasPricingSection: true,
    };
  }

  // No pricing section on the homepage: only accept prices with clear billing units/context.
  $p("nav, footer").remove();
  const bodyClean = clean($p("body").text());
  const contextualPrices = extractPricesWithBillingContext(bodyClean);
  return {
    priceMentions: contextualPrices,
    pricingText: "",
    hasPricingSection: false,
  };
}

function samePage(a: string, b: string): boolean {
  try {
    const ua = new URL(a);
    const ub = new URL(b);
    return (
      ua.hostname.replace(/^www\./, "").toLowerCase() === ub.hostname.replace(/^www\./, "").toLowerCase() &&
      ua.pathname.replace(/\/+$/, "") === ub.pathname.replace(/\/+$/, "")
    );
  } catch {
    return a === b;
  }
}

function clean(s: string) {
  return s.replace(/\s+/g, " ").trim();
}

function uniq(arr: string[], max: number) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const a of arr) {
    const k = a.toLowerCase();
    if (!a || seen.has(k)) continue;
    seen.add(k);
    out.push(a);
    if (out.length >= max) break;
  }
  return out;
}

const X_RESERVED = new Set(["intent", "share", "home", "i", "search", "hashtag", "login", "signup", "explore", "settings"]);

function handleFromUrl(href: string): string | null {
  try {
    const u = new URL(href);
    if (!/(^|\.)(x|twitter)\.com$/.test(u.hostname)) return null;
    const first = u.pathname.split("/").filter(Boolean)[0];
    if (!first || X_RESERVED.has(first.toLowerCase()) || !/^[A-Za-z0-9_]{1,15}$/.test(first)) return null;
    return first;
  } catch {
    return null;
  }
}

export function extract(
  html: string,
  pageUrl: URL,
  meta: { status: number; ms: number; bytes: number },
  opts: { isPricingPage?: boolean } = {},
): PageData {
  const pricingInfo = extractPricingFromDom(html, pageUrl, !!opts.isPricingPage);
  const $ = cheerio.load(html);
  const abs = (href?: string) => {
    try {
      return href ? new URL(href, pageUrl).toString() : null;
    } catch {
      return null;
    }
  };

  // Gather structural signals before stripping noise.
  const scripts = $("script[src]").length + $("script:not([src])").length;
  const stylesheets = $('link[rel="stylesheet"]').length + $("style").length;
  const fontFamilies = uniq(
    $('link[href*="fonts.googleapis.com"]')
      .map((_, el) => {
        const href = $(el).attr("href") || "";
        return [...href.matchAll(/family=([^:&]+)/g)].map((m) => decodeURIComponent(m[1].replace(/\+/g, " ")));
      })
      .get()
      .flat(),
    8,
  );

  const twitterMeta = $('meta[name="twitter:site"], meta[name="twitter:creator"]').attr("content") || "";
  let xHandle: string | null = /^@?[A-Za-z0-9_]{1,15}$/.test(twitterMeta.trim()) ? twitterMeta.trim().replace(/^@/, "") : null;

  const allLinks = $("a[href]")
    .map((_, el) => ({ href: abs($(el).attr("href")) || "", text: clean($(el).text()) }))
    .get();

  const socialLinks = uniq(
    allLinks
      .map((l) => l.href)
      .filter((h) => /(x\.com|twitter\.com|linkedin\.com|github\.com|youtube\.com|instagram\.com|tiktok\.com|discord\.(gg|com)|producthunt\.com)/.test(h)),
    10,
  );
  if (!xHandle) {
    for (const l of socialLinks) {
      const h = handleFromUrl(l);
      if (h) {
        xHandle = h;
        break;
      }
    }
  }

  const host = pageUrl.hostname.replace(/^www\./, "").toLowerCase();
  const internalLinks = allLinks.filter((l) => {
    try {
      return new URL(l.href).hostname.replace(/^www\./, "").toLowerCase() === host && !samePage(l.href, pageUrl.toString());
    } catch {
      return false;
    }
  });
  const findInternal = (exactPathRe: RegExp, looseRe: RegExp) =>
    internalLinks.find((l) => exactPathRe.test(new URL(l.href).pathname))?.href ||
    internalLinks.find((l) => looseRe.test(new URL(l.href).pathname) || looseRe.test(l.text))?.href ||
    null;

  const images = $("img");
  const imagesMissingAlt = images.filter((_, el) => !($(el).attr("alt") || "").trim()).length;

  // Count customer/partner logos outside <header>, <nav>, and <footer> so the site's own
  // navbar/footer brand logo is never miscounted as customer social proof.
  const contentImages = images.filter((_, el) => !$(el).closest(BRAND_CHROME_SEL).length);
  const countedLogoImgs = new Set<unknown>();
  const logoNameRaw: string[] = [];
  contentImages.each((_, el) => {
    const alt = $(el).attr("alt") || "";
    const src = $(el).attr("src") || "";
    if (/logo/i.test(alt + src)) {
      countedLogoImgs.add(el);
      if (alt) logoNameRaw.push(alt);
    }
  });

  // Also count inline <svg> (and unlabeled <img>) logo walls inside sections near
  // "trusted by / used by / loved by / backed by / teams at" headings BEFORE stripping <svg>.
  const UI_ICON_CLASS_RE = /\b(lucide|heroicon|chevron|arrow|check|star|close|menu|caret|spinner|loader)\b/i;
  const AVATAR_RE = /\b(avatar|headshot|portrait|profile|founder|author)\b/i;
  const countedLogoWalls: unknown[] = [];
  let svgLogoCount = 0;

  $("section, div, ul, figure").each((_, el) => {
    const node = $(el);
    if (node.closest(BRAND_CHROME_SEL).length) return;
    if (countedLogoWalls.some((parent) => $(parent as never).find(el).length > 0)) return;

    const idAttr = node.attr("id") || "";
    const clsAttr = node.attr("class") || "";
    const attrHit = LOGO_WALL_ATTR_RE.test(idAttr) || LOGO_WALL_ATTR_RE.test(clsAttr);

    const ownText = clean(node.clone().find("script, style, svg").remove().end().text());
    if (ownText.length > 420) return; // skip huge multi-section page wrappers

    const leadHeading = clean(node.find("h2, h3, h4, p, span, figcaption").slice(0, 2).text());
    const prevText = clean(node.prev().text());
    const headingHit =
      LOGO_WALL_HEADING_RE.test(leadHeading) ||
      (ownText.length <= 240 && LOGO_WALL_HEADING_RE.test(ownText)) ||
      (prevText.length > 0 && prevText.length <= 160 && LOGO_WALL_HEADING_RE.test(prevText));

    if (!attrHit && !headingHit) return;

    const svgs = node.find("svg").filter((__, svgEl) => {
      const s = $(svgEl);
      if (s.closest(BRAND_CHROME_SEL).length) return false;
      const sCls = s.attr("class") || "";
      const sLabel = clean(s.attr("aria-label") || s.find("title").first().text() || "");
      if (UI_ICON_CLASS_RE.test(sCls) && !/logo/i.test(sCls + " " + sLabel)) return false;
      const w = parseFloat(s.attr("width") || "");
      const h = parseFloat(s.attr("height") || "");
      if (Number.isFinite(w) && Number.isFinite(h) && w <= 20 && h <= 20 && !sLabel) return false;
      return true;
    });

    const wallImgs = node.find("img").filter((__, imgEl) => {
      if (countedLogoImgs.has(imgEl)) return false;
      const im = $(imgEl);
      const metaStr = `${im.attr("alt") || ""} ${im.attr("class") || ""} ${im.attr("src") || ""}`;
      if (AVATAR_RE.test(metaStr)) return false;
      const w = parseFloat(im.attr("width") || "");
      const h = parseFloat(im.attr("height") || "");
      if (Number.isFinite(w) && Number.isFinite(h) && w <= 20 && h <= 20) return false;
      return true;
    });

    const hasNamedSvg = svgs
      .toArray()
      .some((svgEl) => !!clean($(svgEl).attr("aria-label") || $(svgEl).find("title").first().text() || "") || /logo/i.test($(svgEl).attr("class") || ""));
    const validSvgs = svgs.length >= 2 || hasNamedSvg ? Math.min(svgs.length, 16) : 0;
    const validWallImgs = wallImgs.length >= 2 ? Math.min(wallImgs.length, 16) : 0;

    if (validSvgs > 0 || validWallImgs > 0) {
      countedLogoWalls.push(el);
      svgLogoCount += validSvgs;
      svgs.slice(0, 16).each((__, svgEl) => {
        const label = clean($(svgEl).attr("aria-label") || $(svgEl).find("title").first().text() || "");
        if (label) logoNameRaw.push(label);
      });
      wallImgs.slice(0, 16).each((__, imgEl) => {
        countedLogoImgs.add(imgEl);
        const alt = clean($(imgEl).attr("alt") || "");
        if (alt) logoNameRaw.push(alt);
      });
    }
  });

  const logoImages = countedLogoImgs.size + svgLogoCount;
  const logoNames = uniq(
    logoNameRaw
      .map((alt) => clean(alt.replace(/\b(company |brand )?logo(type)?\b/gi, "").replace(/[|·–—-]+$/, "")))
      .filter((n) => n.length >= 2 && n.length <= 40 && !/^(logos?|customers?|clients?|partners?|company|brand|image|icon)$/i.test(n)),
    24,
  );

  // Mark cards that contain 4+ inline star SVGs before stripping <svg>, so Tailwind star-rating reviews are recognized.
  const starRatedCards = new Set<unknown>();
  $("article, figure, li, div").each((_, el) => {
    const node = $(el);
    if (node.closest(BRAND_CHROME_SEL).length) return;
    const starSvgs = node.find("svg").filter((__, svgEl) => {
      const s = $(svgEl);
      const hint = `${s.attr("class") || ""} ${s.attr("aria-label") || ""} ${s.find("title").first().text() || ""}`;
      return /\bstar\b/i.test(hint);
    });
    if (starSvgs.length >= 4 && starSvgs.length <= 10) starRatedCards.add(el);
  });

  const pathWords = (href: string) => {
    try {
      return new URL(href).pathname.replace(/[-_/]+/g, " ");
    } catch {
      return "";
    }
  };
  const compareLinks = uniq(
    allLinks
      .filter((l) => /\b(vs|versus|alternatives?|compare|comparison)\b/i.test(`${l.text} ${pathWords(l.href)}`))
      .map((l) => `${l.text.slice(0, 60) || "(link)"} → ${l.href.slice(0, 160)}`),
    8,
  );

  const iconHref =
    $('link[rel="icon"]').attr("href") ||
    $('link[rel="shortcut icon"]').attr("href") ||
    $('link[rel="apple-touch-icon"]').attr("href");

  $("script, style, noscript, svg, template, iframe").remove();

  // Headings: an aria-label holds the clean sentence when the visible heading is decorated
  // (e.g. cal.com's H1 has an animated calendar widget inside it).
  $("h1[aria-label], h2[aria-label], h3[aria-label]").each((_, el) => {
    const label = $(el).attr("aria-label")?.trim();
    if (label && label.length > 3) $(el).text(label);
  });
  // Decorative content hidden from screen readers isn't copy; don't read or roast it.
  $('[aria-hidden="true"], [hidden]').remove();

  // Keep words apart: "Email for<br/>developers" must read "Email for developers", not "Email fordevelopers".
  // Spans are left alone so letter-by-letter animated headlines don't become "H e l l o".
  $("br, hr").replaceWith(" ");
  // "<span>Meet Fred</span>Your AI teammate" → "Meet Fred Your…": a word ending lowercase, followed by one
  // starting uppercase, is two words. (Letter-by-letter animations and acronyms aren't affected.)
  $("span, strong, em, b, i").each((_, el) => {
    const own = $(el).text();
    const next = el.nextSibling ? $(el.nextSibling).text() : "";
    if (/[a-z]$/.test(own) && /^[A-Z]/.test(next)) $(el).after(" ");
  });
  $("p, div, li, dt, dd, td, th, h1, h2, h3, h4, h5, h6, a, button, label, section, article, header, footer, nav, blockquote, figcaption").after(" ");

  const textOf = (sel: string, max: number, maxLen = 160) =>
    uniq(
      $(sel)
        .map((_, el) => clean($(el).text()).slice(0, maxLen))
        .get()
        .filter((t) => t.length > 1),
      max,
    );

  // Extract CTAs inside the hero (section containing H1) and <main>/body FIRST,
  // skipping <header>, <nav>, <footer>, and cookie banners so ctas[0] is the real hero CTA.
  // Fall back to header/nav buttons only if zero CTAs exist in hero/main.
  const ctaTextOf = (el: unknown): string => {
    const node = $(el as never);
    const raw = node.is("input") ? node.attr("value") || "" : node.text();
    return clean(raw);
  };
  const isCtaText = (t: string) => t.length > 1 && t.length < 40 && CTA_RE.test(t) && !NON_CTA_TEXT_RE.test(t);
  const collectCtas = (scope: ReturnType<typeof $>, skipChrome: boolean) =>
    scope
      .find("a, button, input[type='submit']")
      .filter((_, el) => !skipChrome || !$(el).closest(CTA_SKIP_SEL).length)
      .map((_, el) => ctaTextOf(el))
      .get()
      .filter(isCtaText);

  const firstH1 = $("h1")
    .filter((_, el) => !$(el).closest(CTA_SKIP_SEL).length)
    .first();
  const heroContainer = firstH1.length
    ? firstH1.closest("section, article, [class*='hero' i], [id*='hero' i], main > div, main")
    : $("");
  const heroCtas = heroContainer.length ? collectCtas(heroContainer, true) : [];
  const mainScope = $("main").length ? $("main") : $("body");
  const mainCtas = collectCtas(mainScope, true);
  const bodyNonChromeCtas = $("main").length ? collectCtas($("body"), true) : [];
  const primaryPool = uniq([...heroCtas, ...mainCtas, ...bodyNonChromeCtas], 12);
  const ctas = primaryPool.length
    ? primaryPool
    : uniq(
        $("header, nav")
          .find("a, button")
          .filter((_, el) => !$(el).closest("[class*='cookie' i], [id*='cookie' i], [class*='consent' i], [id*='consent' i]").length)
          .map((_, el) => ctaTextOf(el))
          .get()
          .filter(isCtaText),
        12,
      );

  // Testimonial signals:
  // 1) Deduplicated leaf testimonial/review/quote blocks (never inflating nested children inside 1 card).
  // 2) Tailwind/utility-class cards with quoted copy + person/role attribution or star ratings.
  const semanticCandidates = $("blockquote, [class*='testimonial' i], [class*='review' i], [class*='quote' i]")
    .filter((_, el) => {
      const node = $(el);
      if (node.closest(BRAND_CHROME_SEL).length) return false;
      const tag = (el.tagName || "").toLowerCase();
      if (tag !== "blockquote") {
        const cls = node.attr("class") || "";
        if (TESTIMONIAL_SUBPART_RE.test(cls) && !/(^|[\s_-])(card|item|box|block|body|text)($|[\s_-])/i.test(cls)) {
          return false;
        }
      }
      const txt = clean(node.text());
      return txt.length >= 25 && txt.length <= 1500;
    })
    .toArray();

  // Keep leaf candidates only so a single nested card (<div class="testimonial-card"><blockquote class="testimonial-quote">)
  // counts once, while a grid of 3 cards counts 3.
  const semanticTestimonials = semanticCandidates.filter(
    (el) => !semanticCandidates.some((other) => other !== el && $(el).find(other).length > 0),
  );

  // Tailwind utility-class sites often have zero semantic "testimonial" classes.
  const tailwindCandidates = $("article, figure, li, div")
    .filter((_, el) => {
      const node = $(el);
      if (node.closest(BRAND_CHROME_SEL).length) return false;
      if (
        semanticTestimonials.some(
          (st) => st === el || $(st).find(el).length > 0 || node.find(st).length > 0,
        )
      ) {
        return false;
      }
      const txt = clean(node.text());
      if (txt.length < 35 || txt.length > 650) return false;
      const hasQuote = QUOTE_TEXT_RE.test(txt);
      const hasStars = STAR_RATING_RE.test(txt) || starRatedCards.has(el);
      const hasAttribution = ATTRIBUTION_RE.test(txt);
      return (hasQuote && (hasAttribution || hasStars)) || (hasStars && hasAttribution);
    })
    .toArray();

  const tailwindTestimonials = tailwindCandidates
    .filter((el) => !tailwindCandidates.some((other) => other !== el && $(el).find(other).length > 0))
    .slice(0, 12);

  const testimonialSignals = semanticTestimonials.length + tailwindTestimonials.length;

  const navLinks = textOf("nav a, header a", 14, 40);
  const firstParagraph =
    $("p")
      .filter((_, el) => !$(el).closest("nav, footer").length)
      .map((_, el) => clean($(el).text()))
      .get()
      .find((t) => t.length >= 25 && t.length <= 320 && !/\bcookies?\b.*\b(accept|consent|experience|privacy)\b/i.test(t))
      ?.slice(0, 260) || "";

  const bodyText = clean($("body").text());
  const footerText = clean($("footer").text()).toLowerCase();
  const allTextLower = bodyText.toLowerCase();

  const trustPhrases = uniq((bodyText.match(TRUST_RE) || []).map((s) => s.toLowerCase()), 12);
  const numbers = uniq(bodyText.match(NUMBER_RE) || [], 10);
  const h1 = textOf("h1", 4);
  const wordCount = bodyText.split(" ").filter(Boolean).length;
  const hasSpaShell = /\bid\s*=\s*["'](?:__next|root|app)["']|data-framer/i.test(html);
  const likelyJsRendered =
    bodyText.length < 300 ||
    (h1.length === 0 && bodyText.length < 1200) ||
    (hasSpaShell && wordCount < 80);

  return {
    url: pageUrl.toString(),
    status: meta.status,
    responseMs: meta.ms,
    bytes: meta.bytes,
    https: pageUrl.protocol === "https:",
    lang: $("html").attr("lang") || null,
    title: clean($("title").first().text()).slice(0, 200),
    metaDescription: clean($('meta[name="description"]').attr("content") || "").slice(0, 300),
    ogTitle: clean($('meta[property="og:title"]').attr("content") || "").slice(0, 200),
    ogDescription: clean($('meta[property="og:description"]').attr("content") || "").slice(0, 300),
    ogImage: !!$('meta[property="og:image"]').attr("content"),
    viewport: !!$('meta[name="viewport"]').attr("content"),
    favicon: abs(iconHref) || new URL("/favicon.ico", pageUrl).toString(),
    xHandle,
    h1,
    h2: textOf("h2", 14),
    h3: textOf("h3", 16, 120),
    ...(firstParagraph ? { firstParagraph } : {}),
    ctas,
    navLinks,
    bodyText: bodyText.slice(0, 9000),
    fullText: bodyText.slice(0, 25_000),
    wordCount,
    images: images.length,
    imagesMissingAlt,
    logoImages,
    forms: $("form").length,
    emailInputs: $('input[type="email"]').length,
    scripts,
    stylesheets,
    fontFamilies,
    socialLinks,
    // Many sites use a single /legal or /policies page instead of separate privacy and terms links.
    hasPrivacy: /privacy|legal/.test(footerText) || allLinks.some((l) => /privacy|\/legal|\/policies|gdpr/i.test(l.href)),
    hasTerms: /terms|legal/.test(footerText) || allLinks.some((l) => /terms|\/tos\b|\/legal|\/policies/i.test(l.href)),
    hasContact: allLinks.some((l) => /^mailto:|contact|support/i.test(l.href)) || /contact|support@/.test(allTextLower),
    priceMentions: pricingInfo.priceMentions,
    pricingText: pricingInfo.pricingText,
    hasPricingSection: pricingInfo.hasPricingSection,
    testimonialSignals,
    trustPhrases,
    numbers,
    internal: {
      pricing: findInternal(/^\/(pricing|plans)(\/|$)/i, /pricing|plans/i),
      features: findInternal(/^\/(features|product|capabilities)(\/|$)/i, /\b(features|capabilities)\b/i),
      about: findInternal(/^\/(about|team|company)(\/|$)/i, /about|team|company/i),
    },
    compareLinks,
    logoNames,
    likelyJsRendered,
  };
}

// ── JS-rendered fallback ─────────────────────────────────────────────

const WAF_CHALLENGE_RE = /\b(just a moment|attention required!?\s*\|\s*cloudflare|checking your browser|enable javascript and cookies to continue|access denied)\b/i;

export async function readerFallback(url: URL, timeoutMs = 20_000): Promise<string | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const headers: Record<string, string> = { Accept: "text/plain", "X-Return-Format": "markdown" };
    if (process.env.JINA_API_KEY) headers.Authorization = `Bearer ${process.env.JINA_API_KEY}`;
    const res = await fetch(`https://r.jina.ai/${url.toString()}`, { headers, signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) return null;
    const text = (await res.text()).trim();
    if (text.length < 120) return null;
    if (text.length < 600 && WAF_CHALLENGE_RE.test(text)) return null;
    return text.slice(0, 9000);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function stripMd(s: string): string {
  return clean(
    s
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, " $1 ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, " $1 ")
      .replace(/[*_`~]/g, ""),
  );
}

/** Pulls a pricing markdown block (under a Pricing/Plans heading) if present. */
function extractMarkdownPricingSection(md: string): string {
  const cleaned = stripPricingMarkdown(md);
  const m = cleaned.match(/^#{1,3}\s+[^\n]*(?:pricing|plans|tiers|billing)[^\n]*\n([\s\S]{40,2500}?)(?=\n#{1,2}\s|\s*$)/im);
  return m ? stripMd(m[0]).slice(0, 1500) : "";
}

/**
 * When a SPA returned an empty/partial HTML shell or a WAF returned 403/503 and Jina Reader rendered it,
 * backfill headings, CTAs, prices, trust signals, internal links and plain text so market discovery and scoring work properly.
 */
export function enrichFromRendered(home: PageData, renderedText: string, pageUrl: URL): PageData {
  const titleMatch = renderedText.match(/^Title:\s*(.+)$/m);
  const bodyMd = renderedText.replace(/^[\s\S]*?Markdown Content:\s*\n/i, "");
  const lines = bodyMd.split(/\r?\n/);

  const mdHeadings = (prefix: string, max: number, maxLen = 160) =>
    uniq(
      lines
        .filter((l) => l.startsWith(prefix) && !l.startsWith(prefix + "#"))
        .map((l) => stripMd(l.slice(prefix.length)).slice(0, maxLen))
        .filter((t) => t.length > 1),
      max,
    );

  const mdLinks: { text: string; href: string }[] = [];
  for (const m of bodyMd.matchAll(/\[([^\]]{1,80})\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g)) {
    try {
      mdLinks.push({ text: stripMd(m[1]), href: new URL(m[2], pageUrl).toString() });
    } catch {}
  }

  const host = pageUrl.hostname.replace(/^www\./, "").toLowerCase();
  const internalMd = mdLinks.filter((l) => {
    try {
      return new URL(l.href).hostname.replace(/^www\./, "").toLowerCase() === host && !samePage(l.href, pageUrl.toString());
    } catch {
      return false;
    }
  });
  const findMdInternal = (exactPathRe: RegExp, looseRe: RegExp) =>
    internalMd.find((l) => exactPathRe.test(new URL(l.href).pathname))?.href ||
    internalMd.find((l) => looseRe.test(new URL(l.href).pathname) || looseRe.test(l.text))?.href ||
    null;

  const plainText = stripMd(bodyMd.replace(/^#{1,6}\s+/gm, ""));
  const mdPricingSection = extractMarkdownPricingSection(bodyMd);
  const mdPrices = mdPricingSection
    ? extractPrices(mdPricingSection)
    : extractPricesWithBillingContext(stripMd(stripPricingMarkdown(bodyMd)));
  const lower = plainText.toLowerCase();

  return {
    ...home,
    title: home.title || clean(titleMatch?.[1] || "").slice(0, 200),
    h1: home.h1.length ? home.h1 : mdHeadings("# ", 4),
    h2: home.h2.length ? home.h2 : mdHeadings("## ", 14),
    h3: home.h3.length ? home.h3 : mdHeadings("### ", 16, 120),
    ctas: home.ctas.length
      ? home.ctas
      : uniq(
          mdLinks
            .map((l) => l.text)
            .filter((t) => t.length > 1 && t.length < 40 && CTA_RE.test(t) && !NON_CTA_TEXT_RE.test(t)),
          12,
        ),
    bodyText: plainText.slice(0, 9000) || home.bodyText,
    fullText: (plainText.length > home.fullText.length ? plainText : home.fullText).slice(0, 25_000),
    wordCount: Math.max(home.wordCount, plainText.split(" ").filter(Boolean).length),
    priceMentions: uniq([...home.priceMentions, ...mdPrices], 10),
    pricingText: home.pricingText || mdPricingSection,
    hasPricingSection: home.hasPricingSection || !!mdPricingSection,
    trustPhrases: uniq([...home.trustPhrases, ...(plainText.match(TRUST_RE) || []).map((s) => s.toLowerCase())], 12),
    numbers: uniq([...home.numbers, ...(plainText.match(NUMBER_RE) || [])], 10),
    hasPrivacy: home.hasPrivacy || mdLinks.some((l) => /privacy|\/legal|\/policies|gdpr/i.test(l.href)) || /\bprivacy policy\b/.test(lower),
    hasTerms: home.hasTerms || mdLinks.some((l) => /terms|\/tos\b|\/legal|\/policies/i.test(l.href)) || /\bterms of (service|use)\b/.test(lower),
    hasContact: home.hasContact || mdLinks.some((l) => /^mailto:|contact|support/i.test(l.href)) || /contact|support@/.test(lower),
    internal: {
      pricing: home.internal.pricing || findMdInternal(/^\/(pricing|plans)(\/|$)/i, /pricing|plans/i),
      features: home.internal.features || findMdInternal(/^\/(features|product|capabilities)(\/|$)/i, /\b(features|capabilities)\b/i),
      about: home.internal.about || findMdInternal(/^\/(about|team|company)(\/|$)/i, /about|team|company/i),
    },
  };
}

// ── Public entry ─────────────────────────────────────────────────────

export interface CrawlResult {
  home: PageData;
  extraPages: {
    kind: "pricing" | "features" | "about";
    url: string;
    h1: string[];
    h2: string[];
    text: string;
    fullText?: string;
    pricingText?: string;
    priceMentions: string[];
  }[];
  renderedText: string | null;
}

/** Combined full crawled text of the startup (homepage + /pricing + /features + /about) for deterministic validation. */
export function fullStartupText(c: CrawlResult): string {
  const h = c.home;
  return [
    h.title,
    h.metaDescription,
    h.ogDescription,
    ...h.h1,
    ...h.h2,
    ...h.h3,
    h.fullText || h.bodyText,
    h.pricingText,
    c.renderedText || "",
    ...c.extraPages.map((p) => `${p.h1.join(" ")} ${p.h2.join(" ")} ${p.pricingText || ""} ${p.fullText || p.text}`),
  ]
    .filter(Boolean)
    .join(" ");
}

export async function crawlSite(url: URL): Promise<CrawlResult> {
  const first = await safeFetch(url);
  let home: PageData;
  let renderedText: string | null = null;

  if (first.status === 403 || first.status === 503) {
    // Common Cloudflare / WAF bot block: try Jina Reader before giving up on a live site.
    renderedText = await readerFallback(first.finalUrl);
    if (!renderedText) {
      throw new CrawlError(`${first.finalUrl.hostname} returned an error (${first.status}). Is the site up?`, 422);
    }
    const base = extract("", first.finalUrl, { status: first.status, ms: first.ms, bytes: first.bytes });
    home = enrichFromRendered(base, renderedText, first.finalUrl);
  } else if (first.status >= 400) {
    throw new CrawlError(`${first.finalUrl.hostname} returned an error (${first.status}). Is the site up?`, 422);
  } else {
    home = extract(first.html, first.finalUrl, { status: first.status, ms: first.ms, bytes: first.bytes });
    if (home.likelyJsRendered) {
      renderedText = await readerFallback(first.finalUrl);
      if (renderedText) {
        home = enrichFromRendered(home, renderedText, first.finalUrl);
      } else if (home.bodyText.length < 300) {
        throw new CrawlError("Your site renders entirely in JavaScript and we couldn't read it. Try again in a minute.", 422);
      }
    }
  }

  const extras = (["pricing", "features", "about"] as const)
    .map((kind) => ({ kind, href: home.internal[kind] }))
    .filter((x): x is { kind: "pricing" | "features" | "about"; href: string } => !!x.href && !samePage(x.href, home.url));

  const extraPages = await Promise.all(
    extras.map(async ({ kind, href }) => {
      try {
        const targetUrl = new URL(href);
        const f = await safeFetch(targetUrl, 8000);
        if (f.status === 403 || f.status === 503) {
          if (kind === "about") return null;
          const md = await readerFallback(f.finalUrl, 10_000);
          if (!md) return null;
          const bodyMd = md.replace(/^[\s\S]*?Markdown Content:\s*\n/i, "");
          const cleanMd = stripMd((kind === "pricing" ? stripPricingMarkdown(bodyMd) : bodyMd).replace(/^#{1,6}\s+/gm, ""));
          if (cleanMd.length < 80) return null;
          return {
            kind,
            url: f.finalUrl.toString(),
            h1: [],
            h2: [],
            text: cleanMd.slice(0, 3500),
            fullText: cleanMd.slice(0, 25_000),
            ...(kind === "pricing" ? { pricingText: cleanMd.slice(0, 1500) } : {}),
            priceMentions: kind === "pricing" ? extractPrices(cleanMd) : [],
          };
        }
        if (f.status >= 400) return null;
        const p = extract(f.html, f.finalUrl, { status: f.status, ms: f.ms, bytes: f.bytes }, { isPricingPage: kind === "pricing" });
        let text = p.bodyText.slice(0, 3500);
        let fullText = p.fullText;
        let pricingText = p.pricingText;
        let priceMentions = p.priceMentions;

        // JS-rendered pricing/features pages or interactive plan toggles: fall back to Jina Reader when thin or zero prices.
        if (
          (kind === "pricing" && (p.bodyText.length < 400 || p.priceMentions.length === 0)) ||
          (kind === "features" && p.likelyJsRendered)
        ) {
          const md = await readerFallback(f.finalUrl, 12_000);
          if (md) {
            const bodyMd = md.replace(/^[\s\S]*?Markdown Content:\s*\n/i, "");
            const cleanMd = stripMd((kind === "pricing" ? stripPricingMarkdown(bodyMd) : bodyMd).replace(/^#{1,6}\s+/gm, ""));
            if (cleanMd.length >= 80) {
              if (kind === "pricing") {
                const mdPrices = extractPrices(cleanMd);
                if (mdPrices.length) priceMentions = uniq([...priceMentions, ...mdPrices], 10);
                if (!pricingText || cleanMd.length > pricingText.length) pricingText = cleanMd.slice(0, 1500);
              }
              if (cleanMd.length > text.length) text = cleanMd.slice(0, 3500);
              if (cleanMd.length > fullText.length) fullText = cleanMd.slice(0, 25_000);
            }
          }
        }

        return {
          kind,
          url: p.url,
          h1: p.h1,
          h2: p.h2.slice(0, 10),
          text,
          fullText,
          ...(kind === "pricing" && pricingText ? { pricingText } : {}),
          priceMentions,
        };
      } catch {
        return null;
      }
    }),
  ).then((r) => r.filter((x): x is NonNullable<typeof x> => !!x));

  return { home, extraPages, renderedText };
}
