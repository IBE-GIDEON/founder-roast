import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { getLaunchChecklist } from "@/lib/programmatic";
import { SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function LaunchChecklistOgImage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const item = getLaunchChecklist(type);
  const fonts = await loadOgFonts();

  const title = item?.name || "Interactive Startup Launch Checklist";
  const stepCount = item ? item.groups.reduce((n, g) => n + g.items.length, 0) : 12;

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
          <span style={{ background: "rgba(255,255,255,0.92)", borderRadius: 999, padding: "8px 18px", fontSize: 16, fontWeight: 600, color: "#067647" }}>
            Free Interactive · {stepCount} Steps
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
          <span style={{ fontSize: 16, fontWeight: 800, color: "#067647", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Launch Readiness Playbook
          </span>
          <span style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em", marginTop: 12 }}>
            {title}
          </span>
          <span style={{ fontSize: 22, color: "#4b5563", marginTop: 18 }}>
            Check off every pre-launch, conversion, SEO &amp; distribution step directly in your browser.
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "#1e3a5f" }}>
          <span>Progress auto-saves · Zero signup</span>
          <span>founderroast.com/launch-checklist →</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
