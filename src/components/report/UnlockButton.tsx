"use client";

import { Check, CheckCircle2, Lock, Mail, ShieldCheck, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { trackEvent } from "@/lib/analytics";

const EMAIL_KEY = "fr_email";
const UNLOCK_ITEMS = [
  "Full idea roast & risks",
  "All blind spots + fixes",
  "Competitor & graveyard teardown",
  "Growth plan + hero rewrite + PDF",
];

export function UnlockButton({
  id,
  price,
  charge,
  variant = "dark",
  label,
  className = "",
  kind = "report",
  accessKey,
}: {
  id: string;
  /** Dollar price shown everywhere, e.g. "$49". */
  price: string;
  /** What Paystack bills when it isn't dollars, e.g. "₦66,300". */
  charge?: string | null;
  variant?: "dark" | "light" | "link";
  label?: string;
  className?: string;
  kind?: "report" | "recheck";
  accessKey?: string;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"pay" | "restore">("pay");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restoreMessage, setRestoreMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function closeModal() {
    if (busy) return;
    setOpen(false);
    setMode("pay");
    setError(null);
    setRestoreMessage(null);
  }

  useEffect(() => {
    if (!open) return;
    try {
      setEmail((e) => e || localStorage.getItem(EMAIL_KEY) || "");
    } catch {}
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape" && !busy) {
        setOpen(false);
        setMode("pay");
        setError(null);
        setRestoreMessage(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, busy]);

  async function restore(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Enter a valid email.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      try {
        localStorage.setItem(EMAIL_KEY, value);
      } catch {}
      const res = await fetch(`/api/report/${encodeURIComponent(id)}/restore`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Couldn't process request. Try again.");
      setRestoreMessage(data.message || "If that email unlocked this report, we just re-sent your private link.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Enter a valid email.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      try {
        localStorage.setItem(EMAIL_KEY, value);
      } catch {}
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, kind, k: accessKey, email: value }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Couldn't start checkout.");
      trackEvent("upgrade", { kind, step: "checkout_redirect", price });
      window.location.href = data.url;
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  const styles =
    variant === "link"
      ? "inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[#2c5fa8] underline-offset-4 transition-colors hover:text-ink hover:underline"
      : `inline-flex h-9 items-center justify-center gap-2 rounded-md px-3.5 text-[13px] font-medium transition-colors ${
          variant === "dark" ? "bg-ink text-white hover:bg-[#1f242c]" : "bg-white text-ink hover:bg-white/90"
        }`;
  const title = kind === "recheck" ? "Run a fix check" : "Unlock the full report";
  const titleId = `pay-${uid}`;
  const emailId = `email-${uid}`;

  const modal =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onMouseDown={(e) => e.target === e.currentTarget && closeModal()}
          >
            {mode === "restore" ? (
              <div className="w-full max-w-[400px] rounded-lg border border-line bg-white p-6 text-left shadow-[0_24px_60px_-20px_rgba(14,17,22,.45)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 id={titleId} className="text-[16px] font-semibold text-ink">
                      Restore my access
                    </h2>
                    <p className="mt-0.5 text-[13px] text-muted">Enter the email you paid with and we&apos;ll re-send your private link.</p>
                  </div>
                  <button type="button" onClick={closeModal} aria-label="Close" className="rounded-md p-1 text-faint hover:bg-[#f2f4f7] hover:text-ink">
                    <X size={16} />
                  </button>
                </div>
                {restoreMessage ? (
                  <div className="mt-5 space-y-4">
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-md border border-[#abefc6] bg-[#f6fef9] px-3.5 py-3 text-[13px] leading-relaxed text-[#067647]"
                    >
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <p>{restoreMessage}</p>
                    </div>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="inline-flex h-10 w-full items-center justify-center rounded-md bg-ink text-[13.5px] font-medium text-white hover:bg-[#1f242c]"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={restore} className="mt-4">
                    <label htmlFor={emailId} className="block text-[12.5px] font-medium text-ink-2">
                      Checkout email
                    </label>
                    <input
                      id={emailId}
                      ref={inputRef}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@startup.com"
                      className="mt-1.5 h-10 w-full rounded-md border border-line px-3 text-[14px] text-ink outline-none focus:border-[#8dbaf0] focus:ring-2 focus:ring-[#cfe1f7]"
                    />
                    {error && (
                      <p role="alert" className="mt-3 rounded-md bg-[#fef3f2] px-3 py-2 text-[12.5px] text-[#b42318]">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={busy}
                      className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-ink text-[13.5px] font-medium text-white hover:bg-[#1f242c] disabled:opacity-70"
                    >
                      <Mail size={14} aria-hidden="true" />
                      {busy ? "Sending link…" : "Re-send my link"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("pay");
                        setError(null);
                      }}
                      className="mt-3 block w-full text-center text-[12px] text-muted hover:text-ink"
                    >
                      ← Back to checkout
                    </button>
                  </form>
                )}
              </div>
            ) : (
            <form onSubmit={pay} className="w-full max-w-[400px] rounded-lg border border-line bg-white p-6 text-left shadow-[0_24px_60px_-20px_rgba(14,17,22,.45)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id={titleId} className="text-[16px] font-semibold text-ink">
                    {title}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-muted">
                    {price}, one-time payment.
                    {charge && <> Billed as {charge} at today&apos;s rate.</>}
                  </p>
                </div>
                <button type="button" onClick={closeModal} aria-label="Close" className="rounded-md p-1 text-faint hover:bg-[#f2f4f7] hover:text-ink">
                  <X size={16} />
                </button>
              </div>
              {kind === "report" && (
                <ul className="mt-4 space-y-1.5 rounded-md border border-line bg-[#fafbfc] px-3.5 py-3 text-[12.5px] text-ink-2">
                  {UNLOCK_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check size={13} strokeWidth={2.5} className="shrink-0 text-[#12b76a]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <label htmlFor={emailId} className="mt-4 block text-[12.5px] font-medium text-ink-2">
                Email
              </label>
              <input
                id={emailId}
                ref={inputRef}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@startup.com"
                className="mt-1.5 h-10 w-full rounded-md border border-line px-3 text-[14px] text-ink outline-none focus:border-[#8dbaf0] focus:ring-2 focus:ring-[#cfe1f7]"
              />
              <p className="mt-1.5 text-[12px] text-faint">Your receipt and private link go here.</p>
              {error && (
                <p role="alert" className="mt-3 rounded-md bg-[#fef3f2] px-3 py-2 text-[12.5px] text-[#b42318]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={busy}
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-ink text-[13.5px] font-medium text-white hover:bg-[#1f242c] disabled:opacity-70"
              >
                {busy && <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/70 border-t-transparent" aria-hidden="true" />}
                {busy ? "Opening secure checkout…" : `Pay ${price}`}
              </button>
              {kind === "report" && (
                <p className="mt-3 flex items-start gap-2 rounded-md border border-[#abefc6]/80 bg-[#f6fef9] px-3 py-2 text-[11.5px] leading-snug text-[#067647]">
                  <ShieldCheck size={14} className="mt-[1px] shrink-0 text-[#079455]" aria-hidden="true" />
                  <span>7-day money-back guarantee if you don&apos;t get at least 3 actionable fixes you hadn&apos;t thought of.</span>
                </p>
              )}
              <p className="mt-2.5 text-center text-[11.5px] text-faint">Secure payment by Paystack</p>
              {kind === "report" && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("restore");
                    setError(null);
                    setRestoreMessage(null);
                  }}
                  className="mt-2 block w-full text-center text-[12px] text-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  Already paid? Re-send my link
                </button>
              )}
            </form>
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          trackEvent("upgrade", { kind, step: "modal_open", price });
          setOpen(true);
        }}
        className={`${styles} ${className}`}
      >
        {kind === "report" && variant !== "link" && <Lock size={13} aria-hidden="true" />}
        {label || `Unlock full report · ${price}`}
      </button>
      {modal}
    </>
  );
}
