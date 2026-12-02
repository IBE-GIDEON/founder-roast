import { NextResponse } from "next/server";
import { isValidId } from "@/lib/reports";
import { getStoredScreenshot, type ScreenshotView } from "@/lib/screenshot";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; view: string }> }) {
  const { id, view } = await params;
  if (!isValidId(id) || (view !== "desktop" && view !== "mobile")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const image = await getStoredScreenshot(id, view as ScreenshotView);
  if (!image) return new NextResponse("Not found", { status: 404 });

  return new NextResponse(new Uint8Array(image.bytes), {
    status: 200,
    headers: {
      "Content-Type": image.mimeType,
      "Cache-Control": "public, max-age=86400, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
