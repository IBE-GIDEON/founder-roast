"use client";

import { CheckCircle2, Mail, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const EMAIL_KEY = "fr_email";

export function RestoreAccess({
  reportId,
  domain,
  className = "text-[12px] text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline",
}: {
  reportId: string;
  domain: string;
  className?: string;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    try {
      setEmail((e) => e || localStorage.getItem(EMAIL_KEY) || "");
    } catch {}
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && !busy && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, busy]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      try {
        localStorage.setItem(EMAIL_KEY, value);
      } catch {}
      const res = await fetch(`/api/report/${encodeURIComponent(reportId)}/restore`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Couldn't process request right now. Try again.");
        return;
      }
      setSentMessage(data.message || "If that email unlocked this report, we just re-sent your private link.");
    } catch {
      setError("Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function close() {
    if (busy) return;
    setOpen(false);
    setError(null);
    setSentMessage(null);
  }

  const titleId = `restore-title-${uid}`;
  const emailId = `restore-email-${uid}`;

  const modal =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <div className="w-full max-w-[400px] rounded-lg border border-line bg-white p-6 text-left shadow-[0_24px_60px_-20px_rgba(14,17,22,.45)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id={titleId} className="text-[16px] font-semibold text-ink">
                    Restore my access
                  </h2>
                  <p className="mt-0.5 text-[13px] text-muted">
                    Enter the email you paid with and we&apos;ll re-send your private link for {domain}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="rounded-md p-1 text-faint hover:bg-[#f2f4f7] hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>

              {sentMessage ? (
                <div className="mt-5 space-y-4">
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-md border border-[#abefc6] bg-[#f6fef9] px-3.5 py-3 text-[13px] leading-relaxed text-[#067647]"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <p>{sentMessage}</p>
                  </div>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex h-10 w-full items-center justify-center rounded-md bg-ink text-[13.5px] font-medium text-white hover:bg-[#1f242c]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-4">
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
                    {busy ? "Sending link…" : "Re-send my private link"}
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Already paid? Re-send my link
      </button>
      {modal}
    </>
  );
}
