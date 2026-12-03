import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // react-pdf and cheerio run only on the server; keep them out of the bundler.
  serverExternalPackages: ["@react-pdf/renderer", "cheerio", "undici", "nodemailer"],
  poweredByHeader: false,
  // fonts read from disk by the roast-card and Open Graph image renderers
  outputFileTracingIncludes: {
    "/api/card/[id]": ["./assets/fonts/**"],
    "/opengraph-image": ["./assets/fonts/**"],
    "/examples/[slug]/opengraph-image": ["./assets/fonts/**"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
