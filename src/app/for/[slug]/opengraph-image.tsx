import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { PRICE_LABEL, SITE_NAME } from "@/lib/site";
import { getUseCase } from "@/lib/use-cases";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function UseCaseOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = getUseCase(slug);
  const fonts = await loadOgFonts();

  const eyebrow = u?.eyebrow || "Tailored AI Landing Page Audit";
  const heading = u?.heroHeading || "Find the exact leaks killing your startup signups.";
  const label = u?.label || "Startup Landing Pages";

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
            For {label}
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
            {eyebrow}
          </span>
          <span style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em", marginTop: 12 }}>
            {heading}
          </span>
          <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
            {["40+ Conversion Signals", "Live Competitor Crawl", "Before/After Hero Rewrite"].map((pill) => (
              <span
                key={pill}
                style={{
                  background: "#f7f8fa",
                  border: "1px solid #e6e9ef",
                  borderRadius: 999,
                  padding: "8px 16px",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#30363f",
                }}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Free score + #1 blind spot in 45 seconds</span>
          <span>Full report &amp; PDF: {PRICE_LABEL} one-time →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
