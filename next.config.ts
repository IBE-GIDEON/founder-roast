import type { NextConfig } from "next";

const NOINDEX_HEADER = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  // react-pdf and cheerio run only on the server; keep them out of the bundler.
  serverExternalPackages: ["@react-pdf/renderer", "cheerio", "undici", "nodemailer"],
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Tree-shakes lucide-react icon imports aggressively to keep client JS lean for Core Web Vitals.
    optimizePackageImports: ["lucide-react"],
  },
  // fonts read from disk by the roast-card and Open Graph image renderers
  outputFileTracingIncludes: {
    "/api/card/[id]": ["./assets/fonts/**"],
    "/opengraph-image": ["./assets/fonts/**"],
    "/examples/[slug]/opengraph-image": ["./assets/fonts/**"],
    "/for/[slug]/opengraph-image": ["./assets/fonts/**"],
    "/guides/[slug]/opengraph-image": ["./assets/fonts/**"],
    "/vs/[slug]/opengraph-image": ["./assets/fonts/**"],
    "/tools/[slug]/opengraph-image": ["./assets/fonts/**"],
    "/startup-roast/[industry]/opengraph-image": ["./assets/fonts/**"],
    "/startup-feedback/[category]/opengraph-image": ["./assets/fonts/**"],
    "/launch-checklist/[type]/opengraph-image": ["./assets/fonts/**"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      // Protect crawl budget: explicitly noindex transient streaming & private API routes.
      { source: "/roast", headers: NOINDEX_HEADER },
      { source: "/api/roast", headers: NOINDEX_HEADER },
      { source: "/api/recheck", headers: NOINDEX_HEADER },
      { source: "/api/checkout", headers: NOINDEX_HEADER },
      { source: "/api/leads", headers: NOINDEX_HEADER },
      { source: "/api/health", headers: NOINDEX_HEADER },
      { source: "/api/paystack/:path*", headers: NOINDEX_HEADER },
      { source: "/api/admin/:path*", headers: NOINDEX_HEADER },
      { source: "/api/report/:path*", headers: NOINDEX_HEADER },
    ];
  },
};

export default nextConfig;
