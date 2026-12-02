import { SCORE_KEYS, SCORE_META, type BlindSpot, type Rewrite, type ScoreKey, type SubScore, type VisualAudit } from "./types";

export interface OriginalHero {
  h1: string;
  subheadline: string;
  primaryCta: string;
}

export function buildRewriteText(rewrite: Rewrite): string {
  return [
    rewrite.headline,
    rewrite.subheadline,
    `Primary CTA: ${rewrite.primaryCta}`,
    `Secondary CTA: ${rewrite.secondaryCta}`,
    rewrite.proofLine,
    ...rewrite.valueProps.map((v) => `${v.title}: ${v.body}`),
    rewrite.closingLine,
  ].join("\n\n");
}

export function buildAiFixPrompt(input: {
  company: string;
  domain: string;
  category?: string;
  original: OriginalHero;
  rewrite: Rewrite;
  blindSpots: BlindSpot[];
  scores: Record<ScoreKey, SubScore>;
  visualAudit?: VisualAudit | null;
}): string {
  const { company, domain, category, original, rewrite, blindSpots, scores, visualAudit } = input;

  // Prioritize fixes from the lowest-scoring categories first so the editor tackles the biggest leaks.
  const rankedScores = [...SCORE_KEYS].sort((a, b) => scores[a].score - scores[b].score);
  const scoreFixSections = rankedScores
    .map((k) => {
      const s = scores[k];
      const topFixes = (s.fixes || []).slice(0, 3);
      if (!topFixes.length) return "";
      return `### ${SCORE_META[k].label} (${s.score}/100)\n${topFixes.map((f) => `- ${f}`).join("\n")}`;
    })
    .filter(Boolean);

  const lines: string[] = [
    `You are upgrading the landing page for ${company} (${domain})${category ? ` in the "${category}" category` : ""} to improve clarity, trust, and conversion.`,
    "Keep my existing tech stack, routing, and design system intact while implementing the exact copy and high-impact fixes below.",
    "",
    "## 1. Current Hero (Before)",
    `- Headline (H1): ${original.h1 || "(none detected on page)"}`,
    `- Subheadline: ${original.subheadline || "(none detected on page)"}`,
    `- Primary CTA: ${original.primaryCta || "(none detected on page)"}`,
    "",
    "## 2. Rewritten Hero & Copy (After)",
    `- Headline (H1): ${rewrite.headline}`,
    `- Subheadline: ${rewrite.subheadline}`,
    `- Primary CTA: ${rewrite.primaryCta}`,
    `- Secondary CTA: ${rewrite.secondaryCta}`,
    `- Proof line (keep [brackets] as TODO placeholders for real metrics): ${rewrite.proofLine}`,
    "- 3 Value Props:",
    ...rewrite.valueProps.map((v, i) => `  ${i + 1}. **${v.title}** — ${v.body}`),
    `- Final closing CTA line: ${rewrite.closingLine}`,
  ];

  if (blindSpots.length) {
    lines.push(
      "",
      `## 3. Blind Spot Fixes (Implement All ${blindSpots.length})`,
      ...blindSpots.flatMap((b, i) => [
        `${i + 1}. **${b.title}**`,
        `   - Evidence: ${b.evidence}`,
        `   - Fix to implement: ${b.fix}`,
      ]),
    );
  }

  if (scoreFixSections.length) {
    lines.push("", "## 4. Top High-Impact Score Fixes (Lowest Scores First)", ...scoreFixSections);
  }

  if (visualAudit && (visualAudit.visualFixes.length > 0 || visualAudit.mobileIssues.length > 0)) {
    lines.push("", "## 5. Above-the-Fold & Mobile Visual Fixes");
    if (!visualAudit.ctaVisibleWithoutScroll) {
      lines.push("- Make sure the primary CTA button is clearly visible above the fold without scrolling on both desktop (1440×900) and mobile (390×844).");
    }
    for (const issue of visualAudit.mobileIssues.slice(0, 3)) lines.push(`- Fix mobile issue: ${issue}`);
    for (const fix of visualAudit.visualFixes.slice(0, 3)) lines.push(`- ${fix}`);
  }

  lines.push(
    "",
    "## Implementation Guidelines",
    "- Preserve existing component structure and styling tokens unless a layout change is needed to fix above-the-fold hierarchy or mobile responsiveness.",
    "- Never invent fake customer logos, numbers, or testimonials — leave clear `// TODO:` comments wherever `[bracketed]` real numbers or quotes should be dropped in.",
    "- Output clean, ready-to-apply code edits for the hero and affected landing page sections.",
  );

  return lines.join("\n");
}
