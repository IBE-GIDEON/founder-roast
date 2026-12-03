"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type Props = {
  reportId: string;
  domain: string;
  hasSecondBlindSpot?: boolean;
};

export function EmailCapture({ reportId, domain, hasSecondBlindSpot = true }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ email: string; emailed: boolean } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleaned, reportId }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; emailed?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Couldn't send right now. Try again.");
        return;
      }
      setResult({ email: cleaned, emailed: !!data.emailed });
      trackEvent("signup", { source: "report_email_capture", domain });
    } catch {
      setError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div
        role="status"
        className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#abefc6] bg-[#f6fef9] px-5 py-3.5 text-[13px] leading-relaxed text-[#067647]"
      >
        <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          {result.emailed ? (
            <>
              <span className="font-semibold">Sent to {result.email}.</span> Check your inbox for your {domain} score, Blind Spot #1
              {hasSecondBlindSpot ? ", and your #2 blind spot title" : ""}.
            </>
          ) : (
            <>
              <span className="font-semibold">Saved for {result.email}.</span> Your {domain} roast lead is recorded (configure SMTP or Resend to send inbox emails).
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-lg border border-line bg-white px-5 py-4">
      <div className="flex flex-col justify-between gap-3.5 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#f5f9ff] text-[#2c5fa8]">
            <Mail size={14} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[13.5px] font-medium text-ink">
              Not ready to unlock?{" "}
              <span className="font-normal text-muted">
                {hasSecondBlindSpot
                  ? "Email yourself this roast + get your #2 blind spot title sent to your inbox."
                  : "Email yourself this roast so you can come back to it later."}
              </span>
            </p>
            <p className="mt-0.5 text-[12px] text-faint">One email with your score, Blind Spot #1, and a link back to {domain}. No spam.</p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@startup.com"
            autoComplete="email"
            aria-label="Email address"
            className="h-9 w-full rounded-md border border-line bg-[#fafbfc] px-3 text-[13px] text-ink outline-none placeholder:text-faint focus:border-ink focus:bg-white sm:w-[220px]"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-md border border-ink bg-white px-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-white disabled:opacity-50"
          >
            {loading ? "Sending…" : "Email me this roast"}
          </button>
        </form>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-[12.5px] text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
}
