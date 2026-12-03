import Link from "next/link";
import { Logo } from "./Brand";
import { CONTACT_EMAIL, CONTACT_LABEL, FOUNDER_NAME, FOUNDER_URL, FOUNDER_X_HANDLE, FOUNDER_X_URL, X_HANDLE } from "@/lib/site";

export function Footer() {
  const cols: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
    {
      title: "Founder Solutions",
      links: [
        { href: "/roast-my-startup", label: "Roast my startup" },
        { href: "/startup-idea-validation", label: "Startup idea validation" },
        { href: "/startup-landing-page-review", label: "Landing page review" },
        { href: "/startup-feedback", label: "Startup feedback" },
        { href: "/saas-feedback-tool", label: "SaaS feedback tool" },
        { href: "/startup-launch-preparation", label: "Launch preparation" },
        { href: "/founder-tools", label: "Founder tools" },
        { href: "/startup-growth-tools", label: "Startup growth tools" },
      ],
    },
    {
      title: "Free Tools & Checklists",
      links: [
        { href: "/launch-checklist/product-hunt", label: "Product Hunt checklist" },
        { href: "/launch-checklist/hacker-news", label: "Show HN checklist" },
        { href: "/launch-checklist/saas-launch", label: "SaaS launch checklist" },
        { href: "/tools/headline-roaster", label: "Headline Roaster" },
        { href: "/tools/cta-grader", label: "CTA Button Grader" },
        { href: "/tools/serp-preview", label: "Google SERP Preview" },
        { href: "/tools/pricing-page-audit", label: "Pricing Page Audit" },
        { href: "/launch-checklist", label: "All checklists →" },
      ],
    },
    {
      title: "Industry Roasts & Verticals",
      links: [
        { href: "/startup-roast/fintech", label: "Fintech startups" },
        { href: "/startup-roast/healthtech", label: "Healthtech startups" },
        { href: "/startup-roast/cybersecurity", label: "Cybersecurity" },
        { href: "/startup-roast/ecommerce-saas", label: "E-commerce SaaS" },
        { href: "/for/saas-landing-pages", label: "SaaS landing pages" },
        { href: "/for/ai-startups", label: "AI startups" },
        { href: "/for/developer-tools", label: "Developer tools" },
        { href: "/startup-roast", label: "All industries →" },
      ],
    },
    {
      title: "Teardowns & Comparisons",
      links: [
        { href: "/examples/linear", label: "Linear teardown" },
        { href: "/examples/stripe", label: "Stripe teardown" },
        { href: "/examples/supabase", label: "Supabase teardown" },
        { href: "/examples/cursor", label: "Cursor teardown" },
        { href: "/vs/chatgpt-landing-page-audit", label: "vs. ChatGPT / Claude" },
        { href: "/vs/cro-agency", label: "vs. CRO Agencies" },
        { href: "/vs/manual-roast-services", label: "vs. Manual Roasts" },
        { href: "/examples", label: "All 16 teardowns →" },
      ],
    },
    {
      title: "Guides, About & Feeds",
      links: [
        { href: "/about", label: "About & Founder" },
        { href: "/r/sample", label: "Full sample report" },
        { href: "/guides/landing-page-roast-checklist", label: "40-point checklist" },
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
    <footer className="mx-auto max-w-[1160px] px-4 pb-10 pt-20 sm:px-6">
      <div className="flex flex-col justify-between gap-12 lg:flex-row">
        <div className="max-w-[220px] shrink-0">
          <Logo />
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            Brutally honest, evidence-backed AI landing page roasts, idea validation &amp; conversion audits.
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-x-7 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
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
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[12.5px] text-faint">
        <span>
          © {new Date().getFullYear()} Founder Roast · Built by{" "}
          <a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink hover:underline">
            {FOUNDER_NAME}
          </a>
        </span>
        <a href={X_HANDLE ? `https://x.com/${X_HANDLE}` : FOUNDER_X_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-ink" aria-label={`Founder Roast and ${FOUNDER_NAME} on X`}>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.2h1.7L7.42 4.72H5.6l11.07 14.48Z" />
          </svg>
          @{X_HANDLE || FOUNDER_X_HANDLE}
        </a>
      </div>
    </footer>
  );
}
