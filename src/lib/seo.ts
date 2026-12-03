import {
  configuredSiteUrl,
  FOUNDER_NAME,
  FOUNDER_ROLE,
  FOUNDER_SHORT_NAME,
  FOUNDER_URL,
  FOUNDER_X_HANDLE,
  FOUNDER_X_URL,
  PRICE_USD_CENTS,
  SITE_NAME,
  X_HANDLE,
} from "./site";

/** Canonical site origin for metadata, sitemaps, and JSON-LD. */
export function siteOrigin(): string {
  return (configuredSiteUrl() || "https://founderroast.com").replace(/\/+$/, "");
}

export function absoluteUrl(pathname = "/"): string {
  const base = siteOrigin();
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return cleanPath === "/" ? `${base}/` : `${base}${cleanPath}`;
}

/** Serializes JSON-LD safely so `</script>` or HTML comments can never break out of a script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

export function founderPersonSchema() {
  const base = siteOrigin();
  return {
    "@type": "Person",
    "@id": `${base}/#founder`,
    name: FOUNDER_NAME,
    alternateName: [FOUNDER_SHORT_NAME, `@${FOUNDER_X_HANDLE}`],
    jobTitle: FOUNDER_ROLE,
    description: `${FOUNDER_NAME} is a ${FOUNDER_ROLE} and the founder of ${SITE_NAME}, an AI startup landing page roast and conversion audit platform.`,
    url: FOUNDER_URL,
    sameAs: [FOUNDER_X_URL, FOUNDER_URL],
    worksFor: { "@id": `${base}/#organization` },
  };
}

export function organizationSchema() {
  const base = siteOrigin();
  const sameAs = Array.from(new Set([X_HANDLE ? `https://x.com/${X_HANDLE}` : "", FOUNDER_X_URL].filter(Boolean)));
  return {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: SITE_NAME,
    url: `${base}/`,
    founder: { "@id": `${base}/#founder` },
    logo: {
      "@type": "ImageObject",
      url: `${base}/apple-icon`,
      width: 180,
      height: 180,
    },
    image: `${base}/opengraph-image`,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function webSiteSchema() {
  const base = siteOrigin();
  return {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    url: `${base}/`,
    name: SITE_NAME,
    alternateName: "FounderRoast",
    description:
      "AI startup landing page roast and conversion audit: design, trust, positioning, revenue scores, blind spots, competitor teardowns, and rewritten hero copy in 45 seconds.",
    publisher: { "@id": `${base}/#organization` },
    inLanguage: "en-US",
  };
}

export function softwareAppSchema(opts?: {
  name?: string;
  description?: string;
  url?: string;
  freeOnly?: boolean;
  featureList?: string[];
  screenshot?: string;
}) {
  const base = siteOrigin();
  const paidPrice = (PRICE_USD_CENTS / 100).toFixed(2).replace(/\.00$/, "");
  const offers = opts?.freeOnly
    ? [
        {
          "@type": "Offer",
          name: opts.name || "Free Online Tool",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      ]
    : [
        {
          "@type": "Offer",
          name: "Free Landing Page Roast",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Full Startup Roast Report & PDF",
          price: paidPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      ];

  return {
    "@type": "SoftwareApplication",
    "@id": `${opts?.url || `${base}/`}#software`,
    name: opts?.name || SITE_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: opts?.url || `${base}/`,
    screenshot: opts?.screenshot || `${base}/opengraph-image`,
    description:
      opts?.description ||
      "Paste any public startup URL to get an AI landing page roast: overall score, 5 sub-score hooks, #1 blind spot, live competitor teardown, and full conversion rewrite.",
    featureList: opts?.featureList || [
      "40+ conversion signals audited across homepage, /pricing, /features, and /about",
      "Live direct competitor crawl and side-by-side Page vs page comparison",
      "5 sub-scores: Idea, Design, Trust, Positioning, and Revenue potential",
      "Before/After rewritten hero copy, AI Fix Prompt, and shareable PDF report",
      "Fix Check re-verification of original findings with 50% refund when cleared",
    ],
    offers,
    publisher: { "@id": `${base}/#organization` },
  };
}

export function howToSchema(opts: {
  name: string;
  description: string;
  totalTime?: string;
  steps: { name: string; text: string }[];
}) {
  return {
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    ...(opts.totalTime ? { totalTime: opts.totalTime } : {}),
    step: opts.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function webPageSchema(opts: { name: string; description: string; path: string }) {
  const base = siteOrigin();
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": `${base}/#website` },
    inLanguage: "en-US",
  };
}

export function faqPageSchema(items: readonly (readonly [string, string])[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Normalizes bare YYYY-MM-DD dates into full ISO-8601 UTC timestamps so Google Rich Results Test emits 0 timezone warnings. */
function isoDateTime(raw: string): string {
  const s = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return `${s}T00:00:00Z`;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toISOString().replace(/\.\d{3}Z$/, "Z");
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  keywords?: string[];
}) {
  const base = siteOrigin();
  const published = isoDateTime(opts.datePublished);
  const modified = isoDateTime(opts.dateModified || opts.datePublished);
  return {
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(opts.path),
    },
    datePublished: published,
    dateModified: modified,
    image: opts.image || `${base}/opengraph-image`,
    author: {
      "@type": "Person",
      "@id": `${base}/#founder`,
      name: FOUNDER_NAME,
      url: FOUNDER_URL,
      sameAs: [FOUNDER_X_URL, FOUNDER_URL],
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${base}/`,
      logo: {
        "@type": "ImageObject",
        url: `${base}/apple-icon`,
        width: 180,
        height: 180,
      },
    },
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    inLanguage: "en-US",
  };
}
