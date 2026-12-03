import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description:
      "AI startup landing page roast and conversion audit: design, trust, positioning, revenue scores, competitor teardowns, and rewritten hero copy.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f8fa",
    theme_color: "#6a9fe6",
    categories: ["business", "productivity", "marketing"],
    icons: [
      {
        src: "/icon",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
