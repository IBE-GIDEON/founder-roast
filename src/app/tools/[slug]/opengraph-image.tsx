import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { SITE_NAME } from "@/lib/site";
import { getMiniTool } from "@/lib/tools";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ToolOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getMiniTool(slug);
  const fonts = await loadOgFonts();

  const badge = t?.badge || "Free CRO Tool";
  const title = t?.name || "Free Startup Landing Page Tool";
  const sub = t?.heroSubheading || "Instant browser-based conversion & SEO grader with zero signup.";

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
              background: "rgba(255,255,255,0.94)",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 16,
              fontWeight: 600,
              color: "#067647",
            }}
          >
            100% Free · No Signup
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
          <span style={{ fontSize: 16, fontWeight: 800, color: "#2c5fa8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {badge}
          </span>
          <span style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", marginTop: 12 }}>
            {title}
          </span>
          <p style={{ fontSize: 22, lineHeight: 1.45, color: "#4b5563", marginTop: 18, marginBottom: 0 }}>{sub}</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Instant score · Concrete fixes · Zero login</span>
          <span>founderroast.com/tools →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
