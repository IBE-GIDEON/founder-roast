import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckSquare } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { RoastForm } from "@/components/RoastForm";
import { LAUNCH_CHECKLISTS } from "@/lib/programmatic";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Interactive Startup Launch Checklists: Product Hunt, Show HN, SaaS & Paid Ads",
  description:
    "Free interactive launch checklists for startup founders: Product Hunt launch checklist, Show HN checklist, SaaS launch checklist, Beta waitlist, Indie Hacker, and Paid Ads.",
  keywords: [
    "startup launch checklist",
    "product hunt launch checklist",
    "show hn launch checklist",
    "saas launch checklist",
    "beta launch checklist",
  ],
  alternates: { canonical: "/launch-checklist" },
  openGraph: {
    title: "Interactive Startup Launch Checklists · Founder Roast",
    description:
      "Checkable, browser-saved launch checklists for Product Hunt, Hacker News, SaaS launches, private betas, indie hackers, and paid ad campaigns.",
    url: absoluteUrl("/launch-checklist"),
  },
};

export default function LaunchChecklistHubPage() {
  return (
    <div className="min-h-screen bg-bg">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "Interactive Startup Launch Checklists",
              description: "Step-by-step interactive startup launch checklists for Product Hunt, Show HN, SaaS, Beta, Indie Hackers, and Paid Ads.",
              url: absoluteUrl("/launch-checklist"),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: LAUNCH_CHECKLISTS.map((l, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: l.name,
                  url: absoluteUrl(`/launch-checklist/${l.slug}`),
                })),
              },
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Launch checklists", path: "/launch-checklist" },
            ]),
          ],
        }}
      />

      <div className="border-b border-line bg-white">
        <Nav />
      </div>

      <main id="main-content" className="mx-auto max-w-[1080px] px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-[720px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-ink-2">
            <CheckSquare size={13} className="text-[#12b76a]" aria-hidden="true" /> Free interactive checklists
          </span>
          <h1 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-display text-ink sm:text-[42px]">
            Interactive startup launch checklists built to protect conversion
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
            Every checklist saves progress directly in your browser so you never ship with a broken OG image, vague hero headline, or untested checkout flow.
          </p>
        </header>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LAUNCH_CHECKLISTS.map((l) => {
            const count = l.groups.reduce((n, g) => n + g.items.length, 0);
            return (
              <Link
                key={l.slug}
                href={`/launch-checklist/${l.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-colors hover:border-ink/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="font-semibold uppercase tracking-[0.07em] text-[#2c5fa8]">{l.shortName}</span>
                    <span className="font-mono text-faint">{count} steps</span>
                  </div>
                  <h2 className="mt-2 text-[19px] font-semibold leading-snug text-ink group-hover:underline">{l.name}</h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{l.heroIntro}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  Open interactive checklist <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </section>

        <section className="sky-card mt-14 rounded-2xl px-6 py-10 text-center sm:px-10">
          <h2 className="text-[24px] font-semibold tracking-display text-ink sm:text-[30px]">
            Step #1 of every launch: roast your live landing page first
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14.5px] text-ink/70">
            Catch your #1 blind spot, verify pricing clarity, and benchmark live competitors in 45 seconds before launch traffic arrives.
          </p>
          <div className="mx-auto mt-6 max-w-[560px]">
            <RoastForm size="md" source="checklist_hub" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
