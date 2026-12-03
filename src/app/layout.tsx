import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteOrigin } from "@/lib/seo";
import { SITE_NAME, X_HANDLE } from "@/lib/site";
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
  authors: [{ name: SITE_NAME, url: siteUrl }],
  creator: SITE_NAME,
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
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12.6 1.8c.4 2.9-1 4.6-2.5 6.3C8.5 9.9 7 11.6 7 14.4A5 5 0 0 0 12 19.5a5 5 0 0 0 5-5.1c0-1.7-.7-3-1.6-4.1-.2 1.3-.9 2.2-1.9 2.6.6-3.6-.4-7.9-.9-11.1Z' fill='%23ff5a1f'/></svg>",
  },
};

export const viewport: Viewport = {
  themeColor: "#6a9fe6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
