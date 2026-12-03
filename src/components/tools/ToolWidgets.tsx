"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Check, Globe, Smartphone, Sparkles } from "lucide-react";
import { scoreColor } from "@/lib/site";
import type { ToolSlug } from "@/lib/tools";

/* ── 1. Headline Roaster ─────────────────────────────────────────────────── */

const BUZZWORDS = [
  "all-in-one",
  "revolutionize",
  "revolutionary",
  "seamless",
  "seamlessly",
  "next-gen",
  "next-generation",
  "supercharge",
  "future of",
  "modern teams",
  "ai-powered",
  "streamline",
  "elevate",
  "unlock",
  "empower",
  "innovative",
  "game-changing",
  "reimagined",
  "world-class",
  "cutting-edge",
  "synergy",
  "transform your",
  "data-driven",
];

const AUDIENCE_HINTS =
  /\b(founders?|startups?|developers?|devs?|engineers?|designers?|sales teams?|marketers?|agencies|freelancers?|creators?|saas|b2b|e-?commerce|shopify|hubspot|salesforce|github|slack|stripe|notion|linear|figma|indie|teams? of \d|revops|product managers?)\b/i;

const ACTION_OR_OUTCOME =
  /\b(cut|save|ship|automate|auto-fill|eliminate|stop|turn|convert|build|deploy|find|fix|roast|audit|close|book|grow|double|halve|replace|sync|without|never|in \d+\s*(sec|seconds|min|minutes|days|hours))\b/i;

function analyzeHeadline(h1: string, sub: string) {
  const cleanH1 = h1.trim();
  const cleanSub = sub.trim();
  const combined = `${cleanH1} ${cleanSub}`.trim();
  const words = cleanH1 ? cleanH1.split(/\s+/).filter(Boolean) : [];
  const lowerH1 = cleanH1.toLowerCase();
  const foundBuzz = BUZZWORDS.filter((b) => lowerH1.includes(b));

  let score = 78;
  const issues: string[] = [];
  const wins: string[] = [];

  if (!cleanH1) {
    return { score: 0, words: 0, foundBuzz: [], issues: ["Enter a headline above to grade it."], wins: [], rewrites: [] };
  }

  // Word count check
  if (words.length < 4) {
    score -= 18;
    issues.push(`Only ${words.length} words — too short for cold visitors to know what you actually do.`);
  } else if (words.length > 14) {
    score -= 16;
    issues.push(`${words.length} words is long for an H1. Aim for 5–12 punchy words and move extra detail into the subheadline.`);
  } else {
    score += 8;
    wins.push(`Crisp scan length (${words.length} words) — readable in under 3 seconds.`);
  }

  // Buzzword penalty
  if (foundBuzz.length > 0) {
    score -= Math.min(36, foundBuzz.length * 14);
    issues.push(`Buzzword alert: "${foundBuzz.join('", "')}" sounds like 1,000 other SaaS sites and tells visitors nothing concrete.`);
  } else {
    score += 8;
    wins.push("Zero generic SaaS clichés detected.");
  }

  // Specificity / numbers / time
  const hasNumber = /\d/.test(combined);
  if (hasNumber) {
    score += 7;
    wins.push("Includes concrete numbers or timing, which anchors credibility immediately.");
  } else {
    score -= 5;
    issues.push("No concrete number, metric, or time-to-value (e.g. 'in 45 seconds', 'saves 4 hrs/week').");
  }

  // Buyer / stack clarity
  if (AUDIENCE_HINTS.test(combined)) {
    score += 7;
    wins.push("Clearly names your target buyer or tool ecosystem.");
  } else {
    score -= 12;
    issues.push("Doesn't name who this is for or what tool stack it connects to—cold visitors won't self-identify.");
  }

  // Concrete outcome verb
  if (ACTION_OR_OUTCOME.test(cleanH1)) {
    score += 6;
    wins.push("Opens with a clear action or concrete outcome.");
  } else {
    score -= 10;
    issues.push("Reads like a static label instead of a painful workflow outcome. Lead with what changes for the buyer.");
  }

  score = Math.max(12, Math.min(98, score));

  const rewrites = [
    "Outcome + Time: \"[Finish painful job] in [under X minutes] — without [status-quo pain].\"",
    "Audience + Wedge: \"Built for [specific buyer]: [core automated workflow] straight inside [existing tool].\"",
    "Anti-Incumbent: \"Stop paying [incumbent/manual cost] for [job]. [Your concrete promise].\"",
  ];

  return { score, words: words.length, foundBuzz, issues, wins, rewrites };
}

function HeadlineRoasterWidget() {
  const [h1, setH1] = useState("The all-in-one AI platform to supercharge modern teams");
  const [sub, setSub] = useState("Streamline your workflows and unlock next-gen productivity.");

  const result = useMemo(() => analyzeHeadline(h1, sub), [h1, sub]);

  return (
    <div className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-7">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          <div>
            <label htmlFor="tool-h1" className="block text-[13px] font-semibold text-ink">
              Your landing page H1 headline
            </label>
            <input
              id="tool-h1"
              type="text"
              value={h1}
              onChange={(e) => setH1(e.target.value)}
              placeholder="e.g. Never take call notes again. Your CRM updates itself."
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2.5 text-[15px] text-ink outline-none transition focus:border-ink focus:bg-white"
            />
            <p className="mt-1 text-[12px] text-faint">{result.words} words · {h1.trim().length} characters (sweet spot: 5–12 words)</p>
          </div>
          <div>
            <label htmlFor="tool-sub" className="block text-[13px] font-semibold text-ink">
              Subheadline <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="tool-sub"
              rows={2}
              value={sub}
              onChange={(e) => setSub(e.target.value)}
              placeholder="e.g. For B2B sales teams on HubSpot & Salesforce."
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2.5 text-[14px] text-ink outline-none transition focus:border-ink focus:bg-white"
            />
          </div>
          <div className="flex flex-wrap gap-2 text-[12px]">
            <span className="text-muted">Try an example:</span>
            <button
              type="button"
              onClick={() => {
                setH1("The all-in-one AI platform to supercharge modern teams");
                setSub("Streamline your workflows and unlock next-gen productivity.");
              }}
              className="rounded-full border border-line px-2.5 py-0.5 text-ink-2 hover:bg-bg"
            >
              Weak SaaS cliché
            </button>
            <button
              type="button"
              onClick={() => {
                setH1("Never take call notes again. Your CRM updates itself.");
                setSub("For B2B sales teams on HubSpot & Salesforce — fills MEDDIC fields in 9 seconds.");
              }}
              className="rounded-full border border-line px-2.5 py-0.5 text-ink-2 hover:bg-bg"
            >
              High-converting H1
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-line bg-[#fafbfc] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">5-Second Clarity Score</p>
              <p className="mt-1 text-[14px] font-semibold text-ink">
                {result.score >= 80
                  ? "Sharp — passes the 5-second test"
                  : result.score >= 55
                    ? "Readable, but leaves conversions on the table"
                    : "Too vague — visitors will bounce in 5 seconds"}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-[44px] font-bold leading-none tabular-nums" style={{ color: scoreColor(result.score) }}>
                {result.score}
              </span>
              <span className="block text-[11px] text-faint">/ 100</span>
            </div>
          </div>

          {result.foundBuzz.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {result.foundBuzz.map((b) => (
                <span key={b} className="rounded bg-[#fef3f2] px-2 py-0.5 text-[11.5px] font-semibold text-[#b42318] ring-1 ring-inset ring-[#fecdca]">
                  Cliché: {b}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 space-y-2 border-t border-line pt-4">
            {result.issues.map((iss) => (
              <p key={iss} className="flex gap-2 text-[13px] leading-snug text-[#912018]">
                <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{iss}</span>
              </p>
            ))}
            {result.wins.map((w) => (
              <p key={w} className="flex gap-2 text-[13px] leading-snug text-[#067647]">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{w}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      {result.rewrites.length > 0 && (
        <div className="mt-5 rounded-lg border border-dashed border-[#cfe0f7] bg-[#f5f9ff] p-4">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">
            <Sparkles size={13} aria-hidden="true" /> Drop-in rewrite formulas
          </p>
          <ul className="mt-2 space-y-1.5 text-[13px] text-ink-2">
            {result.rewrites.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ── 2. CTA Button Grader ────────────────────────────────────────────────── */

const HIGH_FRICTION_CTA = /\b(book a demo|request a demo|schedule a demo|contact sales|talk to sales|submit|sign up|register|learn more|click here|inquire)\b/i;
const STRONG_VERB_CTA = /\b(roast|audit|start|try|build|create|generate|get|sync|launch|deploy|preview|calculate|check|claim|watch|see)\b/i;
const VALUE_OR_FREE_CTA = /\b(free|my|score|report|trial|demo|sandbox|instant|45s|in \d+)\b/i;
const RISK_REVERSAL_RE = /\b(no credit card|free|cancel anytime|money-back|refund|minute|seconds|no signup|no install|instant)\b/i;

function analyzeCta(cta: string, micro: string) {
  const clean = cta.trim();
  const cleanMicro = micro.trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];

  if (!clean) {
    return { score: 0, issues: ["Enter your CTA button text to score it."], wins: [], swaps: [] };
  }

  let score = 70;
  const issues: string[] = [];
  const wins: string[] = [];

  if (HIGH_FRICTION_CTA.test(clean)) {
    score -= 26;
    issues.push(`"${clean}" signals high effort or a sales barrier. Self-serve buyers hesitate before clicking.`);
  } else {
    score += 8;
    wins.push("Avoids classic high-friction sales/form button traps.");
  }

  if (STRONG_VERB_CTA.test(clean)) {
    score += 10;
    wins.push("Uses an active, concrete action verb.");
  } else {
    score -= 10;
    issues.push("Starts without a vivid action verb. Begin with what the user immediately gets or builds.");
  }

  if (VALUE_OR_FREE_CTA.test(clean)) {
    score += 8;
    wins.push("Communicates immediate value or low-risk entry right on the button.");
  } else {
    score -= 6;
    issues.push("Doesn't hint at the reward (e.g. 'free', 'my score', 'in 60s').");
  }

  if (words.length < 2 || words.length > 6) {
    score -= 10;
    issues.push(`${words.length} word(s) — the highest-converting hero buttons land at 2–5 punchy words.`);
  } else {
    score += 4;
    wins.push(`Clean button length (${words.length} words) that won't wrap awkwardly on mobile.`);
  }

  if (cleanMicro && RISK_REVERSAL_RE.test(cleanMicro)) {
    score += 10;
    wins.push("Risk-reversal micro-copy underneath actively lowers click anxiety.");
  } else {
    score -= 8;
    issues.push("Add short risk-reversal micro-copy underneath (e.g. 'Free score in 45s · No credit card or signup').");
  }

  score = Math.max(15, Math.min(98, score));
  const swaps = [
    "Get my free audit in 45s",
    "Start free — no credit card",
    "Try an interactive sample",
    "Build my first workflow free",
  ];
  return { score, issues, wins, swaps };
}

function CtaGraderWidget() {
  const [cta, setCta] = useState("Book a demo");
  const [micro, setMicro] = useState("");
  const res = useMemo(() => analyzeCta(cta, micro), [cta, micro]);

  return (
    <div className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-7">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-4">
          <div>
            <label htmlFor="tool-cta" className="block text-[13px] font-semibold text-ink">
              Primary CTA button label
            </label>
            <input
              id="tool-cta"
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              placeholder="e.g. Start 14-day free trial"
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <div>
            <label htmlFor="tool-micro" className="block text-[13px] font-semibold text-ink">
              Micro-copy directly under the button <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="tool-micro"
              type="text"
              value={micro}
              onChange={(e) => setMicro(e.target.value)}
              placeholder="e.g. No credit card required · 2-minute setup"
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-ink focus:bg-white"
            />
          </div>
          {/* Live button preview */}
          <div className="rounded-lg border border-line bg-[#f7f8fa] p-4 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-faint">Live button preview</p>
            <div className="mt-3">
              <span className="inline-flex rounded-full bg-ink px-6 py-2.5 text-[14px] font-medium text-white shadow-sm">
                {cta.trim() || "Your button label"}
              </span>
              {micro.trim() && <p className="mt-2 text-[12px] text-muted">{micro.trim()}</p>}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-line bg-[#fafbfc] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">CTA Conversion Score</p>
              <p className="mt-1 text-[14px] font-semibold text-ink">
                {res.score >= 80 ? "Low-friction, action-driven CTA" : res.score >= 55 ? "Decent, but can pull more clicks" : "High friction — bleeding clicks"}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-[44px] font-bold leading-none tabular-nums" style={{ color: scoreColor(res.score) }}>
                {res.score}
              </span>
              <span className="block text-[11px] text-faint">/ 100</span>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-line pt-4">
            {res.issues.map((iss) => (
              <p key={iss} className="flex gap-2 text-[13px] leading-snug text-[#912018]">
                <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{iss}</span>
              </p>
            ))}
            {res.wins.map((w) => (
              <p key={w} className="flex gap-2 text-[13px] leading-snug text-[#067647]">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{w}</span>
              </p>
            ))}
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-faint">Higher-converting swaps (click to test)</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {res.swaps.map((sw) => (
                <button
                  key={sw}
                  type="button"
                  onClick={() => {
                    setCta(sw);
                    if (!micro.trim()) setMicro("No credit card required · Takes under 60 seconds");
                  }}
                  className="rounded-full border border-line bg-white px-2.5 py-1 text-[12px] font-medium text-ink-2 hover:border-ink/40 hover:text-ink"
                >
                  {sw}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 3. Google SERP & Social Preview ─────────────────────────────────────── */

/** Approximate pixel width in Arial/Roboto 20px (title) or 14px (description). */
function approxPixels(text: string, fontSize: number): number {
  let px = 0;
  for (const ch of text) {
    if ("ilI1.,|:;'!` ".includes(ch)) px += fontSize * 0.3;
    else if ("MW@#%&".includes(ch)) px += fontSize * 0.85;
    else if (ch >= "A" && ch <= "Z") px += fontSize * 0.66;
    else px += fontSize * 0.54;
  }
  return Math.round(px);
}

function truncateToPx(text: string, maxPx: number, fontSize: number): string {
  if (approxPixels(text, fontSize) <= maxPx) return text;
  let out = "";
  for (const ch of text) {
    if (approxPixels(out + ch + "…", fontSize) > maxPx) break;
    out += ch;
  }
  return `${out.trimEnd()}…`;
}

function SerpPreviewWidget() {
  const [url, setUrl] = useState("https://yourstartup.com/pricing");
  const [title, setTitle] = useState("YourStartup — Automated HubSpot Call Notes for B2B Sales Teams");
  const [desc, setDesc] = useState(
    "Stop wasting Friday afternoons updating HubSpot. Auto-fill MEDDIC deal fields after every Zoom call in 9 seconds. Try 3 calls free — no credit card.",
  );
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState(false);

  const titlePx = approxPixels(title, 20);
  const descPx = approxPixels(desc, 14);
  const titleMax = device === "desktop" ? 580 : 520;
  const descMax = device === "desktop" ? 920 : 680;
  const titleOver = titlePx > titleMax;
  const descOver = descPx > descMax;

  let host = "yourstartup.com";
  let breadcrumb = "yourstartup.com";
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`);
    host = u.hostname.replace(/^www\./, "");
    const segs = u.pathname.split("/").filter(Boolean);
    breadcrumb = segs.length ? `${host} › ${segs.join(" › ")}` : host;
  } catch {}

  const copyTags = () => {
    const snippet = `<title>${title}</title>\n<meta name="description" content="${desc.replace(/"/g, "&quot;")}" />`;
    navigator.clipboard?.writeText(snippet).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-7">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <div>
            <label htmlFor="serp-url" className="block text-[13px] font-semibold text-ink">
              Page URL
            </label>
            <input
              id="serp-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2 text-[14px] text-ink outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px]">
              <label htmlFor="serp-title" className="font-semibold text-ink">
                Meta Title Tag
              </label>
              <span className={titleOver ? "font-semibold text-[#b42318]" : "text-muted"}>
                {title.length} chars · ~{titlePx}/{titleMax}px
              </span>
            </div>
            <input
              id="serp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2 text-[14px] text-ink outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px]">
              <label htmlFor="serp-desc" className="font-semibold text-ink">
                Meta Description
              </label>
              <span className={descOver ? "font-semibold text-[#b42318]" : "text-muted"}>
                {desc.length} chars · ~{descPx}/{descMax}px
              </span>
            </div>
            <textarea
              id="serp-desc"
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-line bg-[#fafbfc] px-3.5 py-2 text-[14px] text-ink outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <button
            type="button"
            onClick={copyTags}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-[#fafbfc] px-3 py-1.5 text-[12.5px] font-medium text-ink hover:bg-bg"
          >
            {copied ? <Check size={13} className="text-[#12b76a]" /> : <Copy size={13} />}
            {copied ? "Copied HTML meta tags" : "Copy <title> & <meta> HTML"}
          </button>
        </div>

        {/* Live Google Snippet Preview */}
        <div className="rounded-xl border border-line bg-[#fafbfc] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">Google Search Preview</p>
            <div className="inline-flex rounded-md border border-line bg-white p-0.5 text-[12px]">
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium ${device === "desktop" ? "bg-ink text-white" : "text-muted"}`}
              >
                <Globe size={12} aria-hidden="true" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-medium ${device === "mobile" ? "bg-ink text-white" : "text-muted"}`}
              >
                <Smartphone size={12} aria-hidden="true" /> Mobile
              </button>
            </div>
          </div>

          <div
            className={`mt-4 rounded-xl border border-line bg-white p-5 ${device === "mobile" ? "mx-auto max-w-[360px]" : ""}`}
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f1f3f4] text-[12px] font-bold uppercase text-[#202124]">
                {host[0] || "S"}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[13px] text-[#202124]">{host}</p>
                <p className="truncate text-[11.5px] text-[#4d5156]">{breadcrumb}</p>
              </div>
            </div>
            <p className="mt-2 text-[19px] leading-[1.3] text-[#1a0dab]">{truncateToPx(title || "Add a title tag", titleMax, 20)}</p>
            <p className="mt-1 text-[13.5px] leading-[1.5] text-[#4d5156]">{truncateToPx(desc || "Add a meta description", descMax, 14)}</p>
          </div>

          <div className="mt-4 space-y-1.5 text-[12.5px]">
            {titleOver ? (
              <p className="flex items-center gap-1.5 text-[#b42318]">
                <AlertTriangle size={13} aria-hidden="true" /> Title exceeds ~{titleMax}px and will truncate on {device}.
              </p>
            ) : title.trim().length < 28 ? (
              <p className="flex items-center gap-1.5 text-[#b54708]">
                <AlertTriangle size={13} aria-hidden="true" /> Title is very short — you&apos;re leaving valuable keyword &amp; benefit real estate unused.
              </p>
            ) : (
              <p className="flex items-center gap-1.5 text-[#067647]">
                <CheckCircle2 size={13} aria-hidden="true" /> Title fits cleanly on Google {device} without truncation.
              </p>
            )}
            {descOver ? (
              <p className="flex items-center gap-1.5 text-[#b42318]">
                <AlertTriangle size={13} aria-hidden="true" /> Meta description may get clipped on {device} — front-load your CTA and benefit.
              </p>
            ) : desc.trim().length < 95 ? (
              <p className="flex items-center gap-1.5 text-[#b54708]">
                <AlertTriangle size={13} aria-hidden="true" /> Description is short ({desc.trim().length} chars) — aim for 125–155 chars to win clicks.
              </p>
            ) : (
              <p className="flex items-center gap-1.5 text-[#067647]">
                <CheckCircle2 size={13} aria-hidden="true" /> Meta description length is right in the sweet spot for CTR.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 4. Pricing Page Audit Calculator ────────────────────────────────────── */

const PRICING_CHECKS: { id: string; label: string; weight: number; fix: string }[] = [
  { id: "public", label: "Public starting price visible (not gated behind 'Contact sales')", weight: 12, fix: "Publish at least an entry tier or anchor price so self-serve evaluators don't bounce to transparent rivals." },
  { id: "tiers", label: "Clean 3–4 tier structure (no decision-paralyzing 6-tier wall)", weight: 9, fix: "Consolidate plans into 3 clear tiers (+ optional Enterprise callout) mapped to buyer stages." },
  { id: "highlight", label: "One clearly highlighted 'Recommended' or 'Most Popular' plan", weight: 8, fix: "Visually spotlight your target middle tier to anchor comparisons and speed up decisions." },
  { id: "annual", label: "Monthly / Annual billing toggle with honest 'billed annually' note", weight: 8, fix: "Add a clear annual toggle (e.g. 'Save 20%') and show exact billing cadence beside the monthly figure." },
  { id: "persona", label: "Each tier opens with a 1-line 'Best for…' buyer persona label", weight: 8, fix: "Add 'Best for solo founders', 'Best for growing teams (5–25)', etc. so visitors immediately self-select." },
  { id: "free", label: "Clear self-serve free tier, free trial, or interactive sandbox", weight: 10, fix: "Give evaluators a low-friction way to see value before pulling out a corporate card." },
  { id: "risk", label: "Explicit risk reversal beside CTA (no credit card / refund / cancel anytime)", weight: 9, fix: "Place your cancellation or money-back promise directly below each checkout button." },
  { id: "metric", label: "Simple, predictable value metric (seats, projects, or flat monthly)", weight: 8, fix: "Eliminate confusing credit math or show concrete usage examples ('~500 leads/mo')." },
  { id: "faq", label: "Pricing FAQ answering billing, upgrades, refunds & security objections", weight: 8, fix: "Add 5–7 focused FAQs right under your pricing cards to catch last-minute checkout hesitation." },
  { id: "proof", label: "Customer quote or recognizable logos right on /pricing", weight: 8, fix: "Buyers decide with their wallet on /pricing — reinforce trust right beside your plan cards." },
  { id: "enterprise", label: "Dedicated Enterprise / Security callout (SSO, SOC 2, invoice billing)", weight: 6, fix: "Add a compact Enterprise strip below your self-serve tiers so big deals know you support procurement." },
  { id: "home-link", label: "Clear '/pricing' link in the top navigation bar & homepage anchor", weight: 6, fix: "Put Pricing in your main nav—forcing buyers to hunt for it costs conversions." },
];

function PricingPageAuditWidget() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    public: true,
    tiers: true,
    "home-link": true,
  });

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const score = PRICING_CHECKS.reduce((sum, c) => sum + (checked[c.id] ? c.weight : 0), 0);
  const missing = PRICING_CHECKS.filter((c) => !checked[c.id]).sort((a, b) => b.weight - a.weight);

  return (
    <div className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-7">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="text-[13px] font-semibold text-ink">Check every element your /pricing page currently has:</p>
          <div className="mt-3 space-y-2">
            {PRICING_CHECKS.map((item) => {
              const on = !!checked[item.id];
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 text-[13.5px] transition ${
                    on ? "border-[#abefc6] bg-[#f6fef9] text-ink" : "border-line bg-[#fafbfc] text-ink-2 hover:border-ink/25"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(item.id)}
                    className="mt-0.5 h-4 w-4 accent-[#0e1116]"
                  />
                  <span className="flex-1">{item.label}</span>
                  <span className="shrink-0 font-mono text-[11.5px] text-faint">+{item.weight}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col rounded-xl border border-line bg-[#fafbfc] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-faint">Pricing Page Score</p>
              <p className="mt-1 text-[14px] font-semibold text-ink">
                {score >= 82
                  ? "Strong revenue page"
                  : score >= 55
                    ? "Solid base, clear leaks left to patch"
                    : "Significant checkout friction detected"}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-[46px] font-bold leading-none tabular-nums" style={{ color: scoreColor(score) }}>
                {score}
              </span>
              <span className="block text-[11px] text-faint">/ 100</span>
            </div>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e6e9ef]">
            <div className="h-full transition-all duration-300" style={{ width: `${score}%`, background: scoreColor(score) }} />
          </div>

          <div className="mt-5 flex-1 border-t border-line pt-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#b42318]">
              {missing.length > 0 ? `Top ${Math.min(4, missing.length)} fixes to ship next` : "All 12 fundamentals covered!"}
            </p>
            {missing.length > 0 ? (
              <ul className="mt-2.5 space-y-2.5">
                {missing.slice(0, 4).map((m) => (
                  <li key={m.id} className="rounded-lg border border-line bg-white p-3 text-[13px] leading-snug text-ink-2">
                    <span className="font-semibold text-ink">+{m.weight} pts:</span> {m.fix}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#067647]">
                Your pricing structure hits all 12 SaaS CRO fundamentals. Next, paste your URL below to benchmark your live tiers against your direct competitors!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToolWidget({ slug }: { slug: ToolSlug }) {
  switch (slug) {
    case "headline-roaster":
      return <HeadlineRoasterWidget />;
    case "cta-grader":
      return <CtaGraderWidget />;
    case "serp-preview":
      return <SerpPreviewWidget />;
    case "pricing-page-audit":
      return <PricingPageAuditWidget />;
  }
}
