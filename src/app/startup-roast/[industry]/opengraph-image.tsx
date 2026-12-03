import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { getIndustryRoast } from "@/lib/programmatic";
import { PRICE_LABEL, SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function IndustryRoastOgImage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const item = getIndustryRoast(industry);
  const fonts = await loadOgFonts();

  const name = item?.name || "Startup Landing Pages";
  const summary = item?.buyerPsychology || "Brutally honest AI landing page roast benchmarked against live industry rivals.";

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #5e97e6 0%, #8ebcf2 54%, #dcebfb 100%)",
          padding: "52px 60px",
          fontFamily: "Inter",
          color: "#0e1116",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 23, fontWeight: 800, color: "#ffffff" }}>{SITE_NAME}</span>
          <span style={{ background: "rgba(255,255,255,0.92)", borderRadius: 999, padding: "8px 18px", fontSize: 16, fontWeight: 600 }}>
            Industry Landing Page Roast
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            borderRadius: 24,
            padding: "44px 48px",
            border: "1px solid #e6e9ef",
            boxShadow: "0 24px 60px rgba(18, 45, 92, 0.18)",
          }}
        >
          <span style={{ fontSize: 16, fontWeight: 800, color: "#ff5a1f", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            45-Second AI Conversion Audit
          </span>
          <span style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em", marginTop: 12 }}>
            {name}
          </span>
          <p style={{ fontSize: 22, lineHeight: 1.45, color: "#4b5563", marginTop: 18, marginBottom: 0 }}>{summary}</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Free score + Blind Spot #1 + Live Competitor Crawl</span>
          <span>Full report {PRICE_LABEL} one-time →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
