"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { buildAiFixPrompt, buildRewriteText, type OriginalHero } from "@/lib/rewritePrompt";
import type { BlindSpot, Rewrite, ScoreKey, SubScore, VisualAudit } from "@/lib/types";

type Mode = "compare" | "after" | "before";

type Props = {
  domain: string;
  company: string;
  category?: string;
  original: OriginalHero;
  rewrite: Rewrite;
  blindSpots: BlindSpot[];
  scores: Record<ScoreKey, SubScore>;
  visualAudit?: VisualAudit | null;
};

export function RewriteCard({ domain, company, category, original, rewrite, blindSpots, scores, visualAudit }: Props) {
  const hasOriginal = Boolean(original.h1 || original.subheadline || original.primaryCta);
  const [mode, setMode] = useState<Mode>(hasOriginal ? "compare" : "after");
  const [copiedRewrite, setCopiedRewrite] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const rewriteText = buildRewriteText(rewrite);
  const aiFixPrompt = buildAiFixPrompt({
    company,
    domain,
    category,
    original,
    rewrite,
    blindSpots,
    scores,
    visualAudit,
  });

  async function copy(text: string, setFlag: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      setTimeout(() => setFlag(false), 2000);
    } catch {}
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      {/* Toolbar: window dots, Before / After toggle, and copy actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#fafbfc] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e4e7ec]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e4e7ec]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e4e7ec]" />
          </div>
          <div
            role="tablist"
            aria-label="Hero comparison mode"
            className="inline-flex rounded-md border border-line bg-white p-0.5 text-[12px]"
          >
            {(
              [
                ["compare", "Before / After"],
                ["before", "Before"],
                ["after", "After"],
              ] as const
            ).map(([k, label]) => {
              const active = mode === k;
              return (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(k)}
                  className={`rounded px-2.5 py-1 font-medium transition-colors ${
                    active ? "bg-ink text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copy(rewriteText, setCopiedRewrite)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-white px-2.5 text-[12.5px] font-medium text-ink-2 transition-colors hover:bg-[#f7f8fa]"
          >
            {copiedRewrite ? <Check size={13} className="text-[#16a34a]" aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            {copiedRewrite ? "Copied" : "Copy rewrite"}
          </button>
          <button
            type="button"
            onClick={() => copy(aiFixPrompt, setCopiedPrompt)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-ink px-3 text-[12.5px] font-medium text-white transition-colors hover:bg-[#1f242c]"
          >
            {copiedPrompt ? (
              <Check size={13} className="text-[#4ade80]" aria-hidden="true" />
            ) : (
              <Sparkles size={13} aria-hidden="true" />
            )}
            {copiedPrompt ? "AI prompt copied" : "Copy AI Fix Prompt (Cursor / Claude / v0)"}
          </button>
        </div>
      </div>

      {/* Hero body */}
      {mode === "compare" ? (
        <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
          {/* Before column */}
          <div className="flex flex-col justify-between bg-[#fafbfc]/70 px-6 py-8 sm:px-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded bg-[#fef3f2] px-2 py-0.5 text-[11px] font-medium text-[#b42318] ring-1 ring-inset ring-[#fecdca]">
                  Before · Current
                </span>
                <span className="truncate font-mono text-[11px] text-faint">{domain}</span>
              </div>
              <p className="mt-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-ink-2 sm:text-[25px]">
                {original.h1 || "No H1 headline detected on page"}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {original.subheadline || "No hero subheadline or meta description detected."}
              </p>
            </div>
            <div className="mt-6">
              {original.primaryCta ? (
                <span className="inline-flex rounded-md border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-muted">
                  {original.primaryCta}
                </span>
              ) : (
                <span className="text-[12.5px] italic text-faint">No clear primary CTA button detected above the fold</span>
              )}
            </div>
          </div>

          {/* After column */}
          <div className="flex flex-col justify-between bg-white px-6 py-8 sm:px-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded bg-[#ecfdf3] px-2 py-0.5 text-[11px] font-medium text-[#067647] ring-1 ring-inset ring-[#abefc6]">
                  After · Rewritten
                </span>
                <span className="truncate font-mono text-[11px] text-faint">proposed hero</span>
              </div>
              <p className="mt-5 text-[24px] font-semibold leading-[1.15] tracking-display text-ink sm:text-[28px]">
                {rewrite.headline}
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{rewrite.subheadline}</p>
            </div>
            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                {rewrite.primaryCta && <span className="rounded-md bg-ink px-4 py-2 text-[13px] font-medium text-white">{rewrite.primaryCta}</span>}
                {rewrite.secondaryCta && <span className="rounded-md border border-line px-4 py-2 text-[13px] font-medium text-ink">{rewrite.secondaryCta}</span>}
              </div>
              {rewrite.proofLine && <p className="mt-3 text-[12px] text-faint">{rewrite.proofLine}</p>}
            </div>
          </div>
        </div>
      ) : mode === "before" ? (
        <div className="bg-[#fafbfc]/70 px-6 py-12 text-center sm:px-12">
          <span className="inline-flex items-center gap-1.5 rounded bg-[#fef3f2] px-2.5 py-0.5 text-[11px] font-medium text-[#b42318] ring-1 ring-inset ring-[#fecdca]">
            Before · Current live copy on {domain}
          </span>
          <p className="mx-auto mt-5 max-w-[640px] text-[26px] font-semibold leading-[1.15] tracking-display text-ink-2 sm:text-[34px]">
            {original.h1 || "No H1 headline detected on page"}
          </p>
          <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-relaxed text-muted">
            {original.subheadline || "No hero subheadline or meta description detected."}
          </p>
          <div className="mt-6 flex justify-center">
            {original.primaryCta ? (
              <span className="rounded-md border border-line bg-white px-4 py-2 text-[13.5px] font-medium text-muted">
                {original.primaryCta}
              </span>
            ) : (
              <span className="text-[13px] italic text-faint">No clear primary CTA button detected above the fold</span>
            )}
          </div>
        </div>
      ) : (
        <div className="px-6 py-12 text-center sm:px-12">
          <span className="inline-flex items-center gap-1.5 rounded bg-[#ecfdf3] px-2.5 py-0.5 text-[11px] font-medium text-[#067647] ring-1 ring-inset ring-[#abefc6]">
            After · Rewritten hero
          </span>
          <p className="mx-auto mt-5 max-w-[640px] text-[28px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[38px]">
            {rewrite.headline}
          </p>
          <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-relaxed text-muted">{rewrite.subheadline}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {rewrite.primaryCta && <span className="rounded-md bg-ink px-4 py-2 text-[13.5px] font-medium text-white">{rewrite.primaryCta}</span>}
            {rewrite.secondaryCta && <span className="rounded-md border border-line px-4 py-2 text-[13.5px] font-medium text-ink">{rewrite.secondaryCta}</span>}
          </div>
          {rewrite.proofLine && <p className="mt-4 text-[12.5px] text-faint">{rewrite.proofLine}</p>}
        </div>
      )}

      {/* Rewritten value props + closing CTA */}
      {rewrite.valueProps.length > 0 && (
        <div
          className={`grid border-t border-line ${
            rewrite.valueProps.length === 1 ? "grid-cols-1" : rewrite.valueProps.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
          }`}
        >
          {rewrite.valueProps.map((v, i) => (
            <div key={`${i}-${v.title}`} className={`p-5 ${i ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
              <p className="text-[14px] font-semibold text-ink">{v.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      )}
      {rewrite.closingLine && (
        <p className="border-t border-line bg-[#fafbfc] px-6 py-4 text-center text-[14px] font-medium text-ink">{rewrite.closingLine}</p>
      )}
    </div>
  );
}
