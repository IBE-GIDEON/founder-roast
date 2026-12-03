import Link from "next/link";
import { Logo } from "./Brand";
import { CONTACT_EMAIL, CONTACT_LABEL, X_HANDLE } from "@/lib/site";

export function Footer() {
  const cols: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
    {
      title: "Product & Free Tools",
      links: [
        { href: "/#roast", label: "Roast my site" },
        { href: "/r/sample", label: "Full sample report" },
        { href: "/tools/headline-roaster", label: "Headline Roaster" },
        { href: "/tools/cta-grader", label: "CTA Button Grader" },
        { href: "/tools/serp-preview", label: "Google SERP Preview" },
        { href: "/tools/pricing-page-audit", label: "Pricing Page Audit" },
        { href: "/#pricing", label: "Pricing" },
      ],
    },
    {
      title: "Comparisons",
      links: [
        { href: "/vs/chatgpt-landing-page-audit", label: "vs. ChatGPT / Claude" },
        { href: "/vs/cro-agency", label: "vs. CRO Agencies" },
        { href: "/vs/manual-roast-services", label: "vs. Manual Roasts" },
        { href: "/vs/hotjar-analytics", label: "vs. Hotjar / PostHog" },
        { href: "/vs/wynter-message-testing", label: "vs. Wynter" },
        { href: "/vs/lighthouse-pagespeed", label: "vs. Lighthouse" },
        { href: "/vs", label: "All comparisons →" },
      ],
    },
    {
      title: "Use Cases",
      links: [
        { href: "/for/saas-landing-pages", label: "SaaS landing pages" },
        { href: "/for/ai-startups", label: "AI startups" },
        { href: "/for/developer-tools", label: "Developer tools" },
        { href: "/for/indie-hackers", label: "Indie hackers" },
        { href: "/for/pre-launch-waitlists", label: "Pre-launch waitlists" },
        { href: "/for/b2b-startups", label: "B2B startups" },
      ],
    },
    {
      title: "Teardowns & Guides",
      links: [
        { href: "/examples/linear", label: "Linear teardown" },
        { href: "/examples/stripe", label: "Stripe teardown" },
        { href: "/examples/supabase", label: "Supabase teardown" },
        { href: "/examples/cursor", label: "Cursor teardown" },
        { href: "/guides/landing-page-roast-checklist", label: "40-point checklist" },
        { href: "/guides/above-the-fold-hero-formula", label: "Hero copy formula" },
        { href: "/examples", label: "All 16 teardowns →" },
      ],
    },
    {
      title: "Legal & Feeds",
      links: [
        { href: "/guides", label: "All CRO guides" },
        { href: "/terms", label: "Terms & refunds" },
        { href: "/privacy", label: "Privacy" },
        { href: "/feed.xml", label: "RSS feed", external: true },
        { href: "/llms.txt", label: "llms.txt", external: true },
        ...(CONTACT_EMAIL ? [{ href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_LABEL, external: true }] : []),
      ],
    },
  ];

  return (
    <footer className="mx-auto max-w-[1140px] px-4 pb-10 pt-20 sm:px-6">
      <div className="flex flex-col justify-between gap-12 lg:flex-row">
        <div className="max-w-[230px] shrink-0">
          <Logo />
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            Brutally honest, evidence-backed AI landing page roasts &amp; startup conversion audits.
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-[12.5px] font-semibold text-ink">{c.title}</p>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} className="text-[13px] text-muted hover:text-ink">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-[13px] text-muted hover:text-ink">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16 flex items-center justify-between border-t border-line pt-6 text-[12.5px] text-faint">
        <span>© {new Date().getFullYear()} Founder Roast</span>
        {X_HANDLE && (
          <a href={`https://x.com/${X_HANDLE}`} className="flex items-center gap-1.5 hover:text-ink" aria-label="Founder Roast on X">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.2h1.7L7.42 4.72H5.6l11.07 14.48Z" />
            </svg>
            @{X_HANDLE}
          </a>
        )}
      </div>
    </footer>
  );
}
