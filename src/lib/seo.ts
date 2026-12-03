import { configuredSiteUrl, PRICE_USD_CENTS, SITE_NAME, X_HANDLE } from "./site";

/** Canonical site origin for metadata, sitemaps, and JSON-LD. */
export function siteOrigin(): string {
  return configuredSiteUrl() || "https://founderroast.com";
}

export function absoluteUrl(pathname = "/"): string {
  const base = siteOrigin().replace(/\/+$/, "");
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return cleanPath === "/" ? `${base}/` : `${base}${cleanPath}`;
}

/** Serializes JSON-LD safely so `</script>` or HTML comments can never break out of a script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

export function organizationSchema() {
  const base = siteOrigin();
  return {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: SITE_NAME,
    url: `${base}/`,
    logo: {
      "@type": "ImageObject",
      url: `${base}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    ...(X_HANDLE ? { sameAs: [`https://x.com/${X_HANDLE}`] } : {}),
  };
}

export function webSiteSchema() {
  const base = siteOrigin();
  return {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    url: `${base}/`,
    name: SITE_NAME,
    description:
      "AI startup landing page roast and conversion audit: design, trust, positioning, revenue scores, blind spots, competitor teardowns, and rewritten hero copy in 45 seconds.",
    publisher: { "@id": `${base}/#organization` },
    inLanguage: "en-US",
  };
}

export function softwareAppSchema(opts?: { name?: string; description?: string; url?: string }) {
  const base = siteOrigin();
  const paidPrice = (PRICE_USD_CENTS / 100).toFixed(2).replace(/\.00$/, "");
  return {
    "@type": "SoftwareApplication",
    "@id": `${opts?.url || `${base}/`}#software`,
    name: opts?.name || SITE_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: opts?.url || `${base}/`,
    description:
      opts?.description ||
      "Paste any public startup URL to get an AI landing page roast: overall score, 5 sub-score hooks, #1 blind spot, live competitor teardown, and full conversion rewrite.",
    offers: [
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
    ],
    publisher: { "@id": `${base}/#organization` },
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
  return {
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(opts.path),
    },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified || opts.datePublished,
    image: opts.image || `${base}/opengraph-image`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${base}/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${base}/`,
      logo: {
        "@type": "ImageObject",
        url: `${base}/opengraph-image`,
      },
    },
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    inLanguage: "en-US",
  };
}
