import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { PRICE_LABEL, SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const alt = "Founder Roast — Free AI Startup Landing Page Roast & Conversion Audit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fonts = await loadOgFonts();
  const pillars = [
    { label: "Design", score: "74", color: "#d97706" },
    { label: "Trust", score: "44", color: "#dc2626" },
    { label: "Positioning", score: "58", color: "#d97706" },
    { label: "Revenue", score: "68", color: "#d97706" },
    { label: "Idea", score: "81", color: "#16a34a" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #5e97e6 0%, #8ebcf2 52%, #dcebfb 100%)",
          padding: "56px 64px",
          fontFamily: "Inter",
          color: "#0e1116",
          position: "relative",
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "#0e1116",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path
                  d="M12.6 1.8c.4 2.9-1 4.6-2.5 6.3C8.5 9.9 7 11.6 7 14.4A5 5 0 0 0 12 19.5a5 5 0 0 0 5-5.1c0-1.7-.7-3-1.6-4.1-.2 1.3-.9 2.2-1.9 2.6.6-3.6-.4-7.9-.9-11.1Z"
                  fill="#ff5a1f"
                />
              </svg>
            </div>
            <span style={{ fontSize: 24, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
              {SITE_NAME}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255,255,255,0.92)",
              borderRadius: 999,
              padding: "10px 22px",
              fontSize: 18,
              fontWeight: 600,
              color: "#0e1116",
            }}
          >
            Free score in 45 seconds · No signup
          </div>
        </div>

        {/* Center hero card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            borderRadius: 24,
            padding: "42px 48px",
            boxShadow: "0 24px 60px rgba(18, 45, 92, 0.18)",
            border: "1px solid #e6e9ef",
          }}
        >
          <div style={{ display: "flex", fontSize: 54, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em", color: "#0e1116" }}>
            Get your startup&apos;s landing page roasted by AI.
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 23, color: "#4b5563", lineHeight: 1.4 }}>
            Real competitor teardowns, #1 blind spot, 40+ conversion signals, and a copy-ready hero rewrite.
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            {pillars.map((p) => (
              <div
                key={p.label}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  background: "#f7f8fa",
                  border: "1px solid #e6e9ef",
                  borderRadius: 14,
                  padding: "14px 18px",
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {p.label}
                </span>
                <span style={{ fontSize: 30, fontWeight: 800, color: p.color, marginTop: 4 }}>{p.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Free score + #1 blind spot + competitor teardown</span>
          <span>Full report &amp; PDF: {PRICE_LABEL} one-time</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
