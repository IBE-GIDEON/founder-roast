"use client";

import { track } from "@vercel/analytics";

export type AnalyticsEventName = "signup" | "generate_roast" | "pricing_click" | "upgrade";

type AnalyticsProps = Record<string, string | number | boolean | null>;

/**
 * Fires typed custom conversion events to Vercel Analytics.
 * Safely swallows errors so ad blockers or non-browser environments never break UX.
 */
export function trackEvent(event: AnalyticsEventName, props?: AnalyticsProps): void {
  if (typeof window === "undefined") return;
  try {
    track(event, props);
  } catch {
    // No-op when blocked or unavailable
  }
}
