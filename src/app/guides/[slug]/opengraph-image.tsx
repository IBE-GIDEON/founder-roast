import { ImageResponse } from "next/og";
import { getGuide } from "@/lib/guides";
import { loadOgFonts } from "@/lib/og-fonts";
import { SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function GuideOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  const fonts = await loadOgFonts();

  const category = g?.category || "Conversion Playbook";
  const title = g?.title || "Startup Landing Page Conversion Guide";
  const readTime = g?.readTime || "6 min read";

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
          <span style={{ fontSize: 23, fontWeight: 800, color: "#ffffff" }}>{SITE_NAME} · Playbooks</span>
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
            {readTime}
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
          <span style={{ fontSize: 16, fontWeight: 800, color: "#2c5fa8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {category}
          </span>
          <span style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", marginTop: 14 }}>
            {title}
          </span>
          <span style={{ fontSize: 21, color: "#4b5563", marginTop: 18 }}>
            Actionable CRO checklists, real before/after rewrites &amp; zero fluff.
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Built on 40+ proven landing page conversion signals</span>
          <span>founderroast.com/guides →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
