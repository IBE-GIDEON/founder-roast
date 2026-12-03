import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { scoreColor, SITE_NAME } from "@/lib/site";
import { getTeardown } from "@/lib/teardowns";
import { SCORE_KEYS, type ScoreKey } from "@/lib/types";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LABELS: Record<ScoreKey, string> = {
  design: "Design",
  trust: "Trust",
  positioning: "Positioning",
  revenue: "Revenue",
};

export default async function TeardownOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTeardown(slug);
  const fonts = await loadOgFonts();

  const name = t?.name || "Startup";
  const domain = t?.domain || "founderroast.com";
  const overall = t?.overall ?? 78;
  const verdict = t?.verdict || "Landing page teardown & conversion audit";
  const blindSpot = t?.blindSpots[0]?.title || "See what visitors notice in the first 5 seconds";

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
          padding: "50px 60px",
          fontFamily: "Inter",
          color: "#0e1116",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#ffffff" }}>{SITE_NAME}</span>
            <span style={{ fontSize: 18, color: "rgba(255,255,255,0.8)" }}>· Landing Page Teardown</span>
          </div>
          <span
            style={{
              background: "rgba(255,255,255,0.92)",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 17,
              fontWeight: 600,
              color: "#0e1116",
            }}
          >
            {domain}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            borderRadius: 24,
            padding: "38px 44px",
            border: "1px solid #e6e9ef",
            boxShadow: "0 24px 60px rgba(18, 45, 92, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 36 }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {name} Teardown
              </span>
              <span style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", marginTop: 10 }}>
                {verdict}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: 176,
                height: 156,
                borderRadius: 20,
                background: "#f7f8fa",
                border: "2px solid #e6e9ef",
              }}
            >
              <span style={{ fontSize: 66, fontWeight: 800, lineHeight: 1, color: scoreColor(overall) }}>{overall}</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#6b7280", marginTop: 6 }}>/ 100</span>
            </div>
          </div>

          {t && (
            <div style={{ display: "flex", gap: 14, marginTop: 28 }}>
              {SCORE_KEYS.map((k) => (
                <div
                  key={k}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "#fafbfc",
                    border: "1px solid #e6e9ef",
                    borderRadius: 12,
                    padding: "12px 16px",
                  }}
                >
                  <span style={{ fontSize: 16, fontWeight: 600, color: "#4b5563" }}>{LABELS[k]}</span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: scoreColor(t.scores[k].score) }}>{t.scores[k].score}</span>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 22,
              padding: "14px 18px",
              borderRadius: 12,
              background: "#fffbfa",
              border: "1px solid #fecdca",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: "#b42318", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Blind Spot #1
            </span>
            <span style={{ fontSize: 18, fontWeight: 600, color: "#0e1116" }}>{blindSpot}</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Full breakdown, 3 blind spots &amp; hero rewrite</span>
          <span>Roast your own URL free →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
