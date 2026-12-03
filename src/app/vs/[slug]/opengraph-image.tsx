import { ImageResponse } from "next/og";
import { getComparison } from "@/lib/comparisons";
import { loadOgFonts } from "@/lib/og-fonts";
import { PRICE_LABEL, SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ComparisonOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  const fonts = await loadOgFonts();

  const altName = c?.alternativeName || "Alternatives";
  const verdict = c?.tldrVerdict || "Honest side-by-side comparison for startup founders.";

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
          <span
            style={{
              background: "rgba(255,255,255,0.92)",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 16,
              fontWeight: 600,
              color: "#0e1116",
            }}
          >
            Honest Side-by-Side Comparison
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            borderRadius: 24,
            padding: "42px 48px",
            border: "1px solid #e6e9ef",
            boxShadow: "0 24px 60px rgba(18, 45, 92, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", color: "#0e1116" }}>{SITE_NAME}</span>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#2c5fa8",
                background: "#eef4fd",
                borderRadius: 999,
                padding: "6px 18px",
              }}
            >
              VS
            </span>
            <span style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", color: "#374151" }}>{altName}</span>
          </div>
          <p style={{ fontSize: 23, lineHeight: 1.45, color: "#4b5563", marginTop: 22, marginBottom: 0 }}>{verdict}</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Speed, pricing, live competitor crawl &amp; honest tradeoffs</span>
          <span>Free score · Full report {PRICE_LABEL} one-time →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
