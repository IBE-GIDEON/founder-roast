import "server-only";
import { getJSON, setJSON } from "./store";
import type { Screenshots } from "./types";

/**
 * Captures desktop (1440×900) and mobile (390×844) above-the-fold screenshots via an external
 * screenshot API. Supports ScreenshotOne, Microlink, or any custom screenshot endpoint via
 * SCREENSHOT_API_URL and SCREENSHOT_API_KEY. Fails gracefully to null when unconfigured or on error.
 */

export type ScreenshotView = "desktop" | "mobile";

export interface CapturedShot {
  view: ScreenshotView;
  width: number;
  height: number;
  mimeType: string;
  base64: string;
  /** Keyless remote URL if the upstream API returned one (e.g. Microlink CDN). */
  publicUrl?: string;
}

export interface CaptureResult {
  desktop: CapturedShot | null;
  mobile: CapturedShot | null;
}

interface ViewportSpec {
  view: ScreenshotView;
  width: number;
  height: number;
  isMobile: boolean;
}

const VIEWPORTS: Record<ScreenshotView, ViewportSpec> = {
  desktop: { view: "desktop", width: 1440, height: 900, isMobile: false },
  mobile: { view: "mobile", width: 390, height: 844, isMobile: true },
};

const SCREENSHOTONE_URL = "https://api.screenshotone.com/take";
const MICROLINK_URL = "https://api.microlink.io";
const TIMEOUT_MS = 18_000;
const MAX_IMAGE_BYTES = 1_500_000;
/** Keep stored base64 comfortably under Upstash Redis 1 MB single-value limit. */
const MAX_KV_BASE64 = 520_000;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

interface EndpointConfig {
  baseUrl: string;
  key: string;
  kind: "screenshotone" | "microlink" | "custom";
}

function resolveEndpoint(): EndpointConfig | null {
  const rawUrl = (process.env.SCREENSHOT_API_URL || "").trim();
  const key = (process.env.SCREENSHOT_API_KEY || "").trim();
  if (!rawUrl && !key) return null;

  let baseUrl = rawUrl;
  if (!baseUrl && key) baseUrl = SCREENSHOTONE_URL;
  else if (baseUrl.toLowerCase() === "screenshotone") baseUrl = SCREENSHOTONE_URL;
  else if (baseUrl.toLowerCase() === "microlink") baseUrl = MICROLINK_URL;

  // Validate protocol (allow template placeholders like {url} during syntax check).
  try {
    const probe = new URL(baseUrl.replace(/\{[a-z]+\}/gi, "placeholder"));
    if (probe.protocol !== "http:" && probe.protocol !== "https:") return null;
  } catch {
    return null;
  }

  const kind: EndpointConfig["kind"] = /screenshotone\.com/i.test(baseUrl)
    ? "screenshotone"
    : /microlink\.io/i.test(baseUrl)
      ? "microlink"
      : "custom";

  return { baseUrl, key, kind };
}

export const screenshotEnabled = () => resolveEndpoint() !== null;

function buildRequest(cfg: EndpointConfig, targetUrl: string, vp: ViewportSpec): { url: string; headers: Record<string, string> } {
  const headers: Record<string, string> = { Accept: "image/jpeg, image/png, image/webp, application/json" };

  if (cfg.kind === "screenshotone") {
    const u = new URL(cfg.baseUrl);
    u.searchParams.set("url", targetUrl);
    u.searchParams.set("viewport_width", String(vp.width));
    u.searchParams.set("viewport_height", String(vp.height));
    u.searchParams.set("full_page", "false");
    u.searchParams.set("format", "jpeg");
    u.searchParams.set("image_quality", "78");
    u.searchParams.set("device_scale_factor", "1");
    u.searchParams.set("block_ads", "true");
    u.searchParams.set("block_cookie_banners", "true");
    u.searchParams.set("delay", "1");
    if (cfg.key) u.searchParams.set("access_key", cfg.key);
    return { url: u.toString(), headers };
  }

  if (cfg.kind === "microlink") {
    const u = new URL(cfg.baseUrl);
    u.searchParams.set("url", targetUrl);
    u.searchParams.set("screenshot", "true");
    u.searchParams.set("meta", "false");
    u.searchParams.set("screenshot.type", "jpeg");
    u.searchParams.set("screenshot.quality", "78");
    u.searchParams.set("screenshot.fullPage", "false");
    u.searchParams.set("viewport.width", String(vp.width));
    u.searchParams.set("viewport.height", String(vp.height));
    u.searchParams.set("viewport.deviceScaleFactor", "1");
    u.searchParams.set("viewport.isMobile", vp.isMobile ? "true" : "false");
    u.searchParams.set("viewport.hasTouch", vp.isMobile ? "true" : "false");
    if (cfg.key) headers["x-api-key"] = cfg.key;
    return { url: u.toString(), headers };
  }

  // Generic / custom screenshot API: supports template placeholders or standard query parameters.
  if (/\{(url|width|height|mobile|key)\}/i.test(cfg.baseUrl)) {
    const hasKeyPlaceholder = /\{key\}/i.test(cfg.baseUrl);
    const url = cfg.baseUrl
      .replace(/\{url\}/gi, encodeURIComponent(targetUrl))
      .replace(/\{width\}/gi, String(vp.width))
      .replace(/\{height\}/gi, String(vp.height))
      .replace(/\{mobile\}/gi, vp.isMobile ? "true" : "false")
      .replace(/\{key\}/gi, encodeURIComponent(cfg.key));
    if (cfg.key && !hasKeyPlaceholder) {
      headers.Authorization = `Bearer ${cfg.key}`;
      headers["x-api-key"] = cfg.key;
    }
    return { url, headers };
  }

  const u = new URL(cfg.baseUrl);
  u.searchParams.set("url", targetUrl);
  u.searchParams.set("width", String(vp.width));
  u.searchParams.set("height", String(vp.height));
  u.searchParams.set("full_page", "false");
  u.searchParams.set("format", "jpeg");
  if (vp.isMobile) u.searchParams.set("mobile", "true");
  if (cfg.key) {
    headers.Authorization = `Bearer ${cfg.key}`;
    headers["x-api-key"] = cfg.key;
  }
  return { url: u.toString(), headers };
}

function sniffRasterMime(bytes: Buffer, declared: string): string | null {
  if (bytes.length < 12) return null;
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  // PNG: 89 50 4E 47
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  const clean = declared.split(";")[0].trim().toLowerCase();
  return ALLOWED_MIME.has(clean) ? clean : null;
}

async function readBoundedBytes(res: Response, maxBytes: number): Promise<Buffer | null> {
  const len = Number(res.headers.get("content-length") || 0);
  if (len > maxBytes) return null;
  if (!res.body) {
    const ab = await res.arrayBuffer();
    return ab.byteLength > 0 && ab.byteLength <= maxBytes ? Buffer.from(ab) : null;
  }
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return total > 0 ? Buffer.concat(chunks) : null;
}

function extractImageUrl(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;
  const data = obj.data && typeof obj.data === "object" ? (obj.data as Record<string, unknown>) : null;
  const dataShot = data?.screenshot && typeof data.screenshot === "object" ? (data.screenshot as Record<string, unknown>) : null;
  const rootShot = obj.screenshot && typeof obj.screenshot === "object" ? (obj.screenshot as Record<string, unknown>) : null;
  const candidates = [dataShot?.url, rootShot?.url, data?.imageUrl, data?.url, obj.imageUrl, obj.url];
  for (const c of candidates) {
    if (typeof c !== "string" || !c.trim()) continue;
    try {
      const u = new URL(c.trim());
      if (u.protocol === "http:" || u.protocol === "https:") return u.toString();
    } catch {}
  }
  return null;
}

async function fetchImageUrl(imageUrl: string, signal: AbortSignal): Promise<{ bytes: Buffer; mimeType: string } | null> {
  const res = await fetch(imageUrl, { headers: { Accept: "image/jpeg, image/png, image/webp" }, signal, cache: "no-store" });
  if (!res.ok) return null;
  const bytes = await readBoundedBytes(res, MAX_IMAGE_BYTES);
  if (!bytes) return null;
  const mimeType = sniffRasterMime(bytes, res.headers.get("content-type") || "");
  return mimeType ? { bytes, mimeType } : null;
}

async function captureOne(cfg: EndpointConfig, targetUrl: string, vp: ViewportSpec): Promise<CapturedShot | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const req = buildRequest(cfg, targetUrl, vp);
    const res = await fetch(req.url, { headers: req.headers, signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) {
      console.warn("[screenshot]", vp.view, "HTTP", res.status);
      return null;
    }

    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (ct.includes("application/json")) {
      const json = (await res.json()) as unknown;
      const imageUrl = extractImageUrl(json);
      if (!imageUrl) {
        console.warn("[screenshot]", vp.view, "JSON response contained no screenshot URL");
        return null;
      }
      const fetched = await fetchImageUrl(imageUrl, ctrl.signal);
      if (!fetched) {
        console.warn("[screenshot]", vp.view, "could not download image from upstream URL");
        return null;
      }
      // Never propagate a URL that embeds the configured secret API key.
      const leaksKey = !!cfg.key && (imageUrl.includes(cfg.key) || imageUrl.includes(encodeURIComponent(cfg.key)));
      const safePublicUrl = leaksKey ? undefined : imageUrl;
      return {
        view: vp.view,
        width: vp.width,
        height: vp.height,
        mimeType: fetched.mimeType,
        base64: fetched.bytes.toString("base64"),
        ...(safePublicUrl ? { publicUrl: safePublicUrl } : {}),
      };
    }

    const bytes = await readBoundedBytes(res, MAX_IMAGE_BYTES);
    if (!bytes) return null;
    const mimeType = sniffRasterMime(bytes, ct);
    if (!mimeType) {
      console.warn("[screenshot]", vp.view, "unsupported content-type:", ct.slice(0, 60));
      return null;
    }
    return {
      view: vp.view,
      width: vp.width,
      height: vp.height,
      mimeType,
      base64: bytes.toString("base64"),
    };
  } catch (e) {
    console.warn("[screenshot]", vp.view, (e as Error).message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Captures desktop (1440×900) and mobile (390×844) above-the-fold screenshots in parallel.
 * Returns null gracefully when screenshot capture is not configured or both captures fail.
 */
export async function captureScreenshots(target: string | URL): Promise<CaptureResult | null> {
  const cfg = resolveEndpoint();
  if (!cfg) return null;

  let targetUrl: string;
  try {
    const parsed = typeof target === "string" ? new URL(target) : target;
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    targetUrl = parsed.toString();
  } catch {
    return null;
  }

  const [desktop, mobile] = await Promise.all([
    captureOne(cfg, targetUrl, VIEWPORTS.desktop),
    captureOne(cfg, targetUrl, VIEWPORTS.mobile),
  ]);

  if (!desktop && !mobile) return null;
  return { desktop, mobile };
}

interface StoredShot {
  mimeType: string;
  data: string;
}

const shotKey = (reportId: string, view: ScreenshotView) => `shot:${reportId}:${view}`;

/**
 * Persists captured screenshots in KV so reports serve durable, keyless images at
 * /api/screenshot/[id]/[view] without bloating the report JSON or leaking API secrets.
 */
export async function persistScreenshots(
  reportId: string,
  captured: CaptureResult | null,
  ttlSeconds: number,
): Promise<Screenshots | undefined> {
  if (!captured) return undefined;
  const out: Screenshots = {};

  const saveOne = async (shot: CapturedShot | null): Promise<string | undefined> => {
    if (!shot) return undefined;
    if (shot.base64.length <= MAX_KV_BASE64) {
      try {
        await setJSON(shotKey(reportId, shot.view), { mimeType: shot.mimeType, data: shot.base64 } satisfies StoredShot, ttlSeconds);
        return `/api/screenshot/${reportId}/${shot.view}`;
      } catch (e) {
        console.warn("[screenshot] failed to persist", shot.view, (e as Error).message);
      }
    }
    return shot.publicUrl;
  };

  const [desktopUrl, mobileUrl] = await Promise.all([saveOne(captured.desktop), saveOne(captured.mobile)]);
  if (desktopUrl) out.desktopUrl = desktopUrl;
  if (mobileUrl) out.mobileUrl = mobileUrl;
  return out.desktopUrl || out.mobileUrl ? out : undefined;
}

export async function getStoredScreenshot(reportId: string, view: ScreenshotView): Promise<{ bytes: Buffer; mimeType: string } | null> {
  const stored = await getJSON<StoredShot>(shotKey(reportId, view));
  if (!stored || typeof stored.data !== "string" || !stored.data || !ALLOWED_MIME.has(stored.mimeType)) return null;
  const bytes = Buffer.from(stored.data, "base64");
  if (!bytes.length) return null;
  return { bytes, mimeType: stored.mimeType };
}
