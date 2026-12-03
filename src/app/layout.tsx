import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteOrigin } from "@/lib/seo";
import { FOUNDER_NAME, FOUNDER_URL, SITE_NAME, X_HANDLE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const siteUrl = siteOrigin();
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: SITE_NAME,
  title: {
    default: "Founder Roast — Free AI Landing Page Roast & Startup Conversion Audit",
    template: "%s · Founder Roast",
  },
  description:
    "Paste your startup URL for a brutally honest AI landing page roast in 45 seconds. Free score, 5 sub-score hooks, #1 blind spot, live competitor teardown, and full hero rewrite.",
  keywords: [
    "landing page roast",
    "AI landing page audit",
    "startup landing page review",
    "SaaS landing page teardown",
    "landing page conversion audit",
    "website critique AI",
    "CRO audit tool",
    "competitor landing page comparison",
  ],
  authors: [
    { name: FOUNDER_NAME, url: FOUNDER_URL },
    { name: SITE_NAME, url: siteUrl },
  ],
  creator: FOUNDER_NAME,
  publisher: SITE_NAME,
  category: "business",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: "Founder Roast — Free AI Landing Page Roast & Conversion Audit",
    description:
      "AI scores your startup landing page on design, trust, positioning, revenue & idea against live competitors. Free score + #1 blind spot in 45 seconds.",
  },
  twitter: {
    card: "summary_large_image",
    ...(X_HANDLE ? { site: `@${X_HANDLE}`, creator: `@${X_HANDLE}` } : {}),
    title: "Founder Roast — Free AI Landing Page Roast & Conversion Audit",
    description:
      "Paste your URL for a free score, 5 sub-score hooks, #1 blind spot, and live competitor teardown in 45 seconds.",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#6a9fe6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${SITE_NAME} Teardowns & Guides`}
          href={`${siteUrl}/feed.xml`}
        />
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
