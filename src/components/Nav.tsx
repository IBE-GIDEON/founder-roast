import Link from "next/link";
import { Logo } from "./Brand";
import { TrackedLink } from "./TrackedLink";

const links = [
  { href: "/examples", label: "Examples" },
  { href: "/tools", label: "Free tools" },
  { href: "/launch-checklist", label: "Checklists" },
  { href: "/vs", label: "Compare" },
  { href: "/guides", label: "Guides" },
];

export function Nav() {
  return (
    <header className="relative z-20">
      <nav aria-label="Primary navigation" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-7">
          <Logo />
          <ul className="hidden items-center gap-5 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[13.5px] font-medium text-ink/70 transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <TrackedLink
                href="/#pricing"
                event="pricing_click"
                eventProps={{ location: "top_nav" }}
                className="text-[13.5px] font-medium text-ink/70 transition-colors hover:text-ink"
              >
                Pricing
              </TrackedLink>
            </li>
          </ul>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/#sample" className="hidden rounded-full px-3 py-1.5 text-[13.5px] font-medium text-ink/75 hover:text-ink sm:block">
            Sample roast
          </Link>
          <Link
            href="/#roast"
            className="rounded-full bg-ink px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_6px_16px_-6px_rgba(14,17,22,.6)] transition-transform hover:-translate-y-px"
          >
            Roast my site
          </Link>
        </div>
      </nav>
    </header>
  );
}
