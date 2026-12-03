import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote, ShieldCheck } from "lucide-react";
import { FOUNDER_TESTIMONIALS, PROOF_METRICS } from "@/lib/social-proof";

export function SocialProof() {
  return (
    <section aria-labelledby="social-proof-heading" className="mx-auto max-w-[1100px] px-4 pb-24 sm:px-6 sm:pb-28">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-[600px]">
          <p className="text-[13px] font-semibold text-[#2c5fa8]">Built for skeptical founders</p>
          <h2 id="social-proof-heading" className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[36px]">
            Why founders run a roast before launching or scaling ads.
          </h2>
        </div>
        <Link href="/examples" className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink hover:underline">
          Inspect 16 real teardowns <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {/* Verifiable proof strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PROOF_METRICS.map((m) => (
          <div key={m.label} className="rounded-xl border border-line bg-white p-4 sm:p-5">
            <p className="text-[28px] font-semibold leading-none tracking-display text-ink sm:text-[32px]">{m.value}</p>
            <p className="mt-2 text-[12.5px] leading-snug text-muted">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Founder feedback & before/after turnaround cards */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {FOUNDER_TESTIMONIALS.map((item) => (
          <figure key={item.role} className="flex flex-col justify-between rounded-xl border border-line bg-white p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Quote size={16} className="text-[#2c5fa8]" aria-hidden="true" />
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf3] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#067647]">
                  <CheckCircle2 size={12} aria-hidden="true" /> {item.scoreJump}
                </span>
              </div>
              <blockquote className="mt-3.5 text-[14px] leading-relaxed text-ink-2">“{item.quote}”</blockquote>
            </div>
            <figcaption className="mt-5 border-t border-line pt-4">
              <p className="text-[13.5px] font-semibold text-ink">{item.role}</p>
              <p className="text-[12px] text-muted">{item.stage}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#2c5fa8]">
                <ShieldCheck size={12} aria-hidden="true" /> {item.fixHighlight}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
