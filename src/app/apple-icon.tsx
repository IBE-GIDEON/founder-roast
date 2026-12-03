import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * 180×180 PNG Apple touch icon & square Organization logo (>= 112×112 for Google Schema).
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          background: "linear-gradient(180deg, #171c26 0%, #0e1116 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="108" height="108" viewBox="0 0 24 24">
          <path
            d="M12.6 1.8c.4 2.9-1 4.6-2.5 6.3C8.5 9.9 7 11.6 7 14.4A5 5 0 0 0 12 19.5a5 5 0 0 0 5-5.1c0-1.7-.7-3-1.6-4.1-.2 1.3-.9 2.2-1.9 2.6.6-3.6-.4-7.9-.9-11.1Z"
            fill="#ff5a1f"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
