import { NextResponse } from "next/server";
import { buildSitemapEntries } from "@/app/sitemap";
import { isAdminRequest } from "@/lib/rate-limit";
import { siteOrigin } from "@/lib/seo";

export const runtime = "nodejs";

/**
 * Admin-authenticated endpoint to submit all public sitemap URLs to IndexNow
 * (instant discovery across Bing, Yandex, DuckDuckGo, Naver & Seznam).
 */
export async function POST(req: Request) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return NextResponse.json({ error: "Set INDEXNOW_KEY in environment variables first." }, { status: 503 });
  }

  const origin = siteOrigin();
  const host = new URL(origin).host;
  const urlList = buildSitemapEntries().map((e) => e.url);

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key,
      keyLocation: `${origin}/indexnow-key.txt`,
      urlList,
    }),
  });

  return NextResponse.json(
    {
      ok: res.ok,
      status: res.status,
      submittedCount: urlList.length,
      host,
    },
    { status: res.ok ? 200 : 502 },
  );
}
