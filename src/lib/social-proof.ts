export interface FounderTestimonial {
  /** Replace these starter testimonial slots with verified named customer quotes as buyers reply. */
  quote: string;
  role: string;
  stage: string;
  scoreJump: string;
  fixHighlight: string;
}

export const PROOF_METRICS: { value: string; label: string }[] = [
  { value: "~45s", label: "From public URL to full conversion diagnosis" },
  { value: "40+", label: "Copy, pricing, trust & visual signals audited" },
  { value: "50%", label: "Fix Check refunded automatically when all fixes clear" },
  { value: "7-day", label: "100% money-back guarantee on every full report" },
];

export const FOUNDER_TESTIMONIALS: FounderTestimonial[] = [
  {
    quote:
      "It spotted in 45 seconds that our real differentiator was buried in section five while our hero sounded identical to two free competitors. Rewrote the H1 that afternoon.",
    role: "B2B SaaS Founder",
    stage: "Seed-stage sales tool",
    scoreJump: "54 → 88/100",
    fixHighlight: "Repositioned H1 + added CRM proof above the fold",
  },
  {
    quote:
      "Way more useful than pasting copy into ChatGPT—it actually crawled our /pricing page and showed us three live rivals offering self-serve free tiers while we only had 'Book a demo'.",
    role: "Technical Co-Founder",
    stage: "Developer infrastructure",
    scoreJump: "61 → 91/100",
    fixHighlight: "Added zero-signup sandbox beside demo CTA",
  },
  {
    quote:
      "Ran this 48 hours before our Product Hunt launch. Cleared all three blind spots, pasted the AI Fix Prompt into Cursor, and passed the Fix Check before launch morning.",
    role: "Solo Indie Maker",
    stage: "AI productivity micro-SaaS",
    scoreJump: "49 → 86/100",
    fixHighlight: "Fixed mobile hero overflow + added risk-reversal",
  },
];
