import "server-only";
import { timingSafeEqual } from "node:crypto";
import { store } from "./store";

export function isAdminRequest(req: Request): boolean {
  const admin = process.env.ADMIN_KEY;
  const given = req.headers.get("x-admin-key");
  if (!admin || !given) return false;
  const a = Buffer.from(admin);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function clientIp(req: Request): string {
  const vercel = req.headers.get("x-vercel-forwarded-for");
  if (vercel) {
    const first = vercel.split(",")[0]?.trim();
    if (first) return first;
  }
  const cf = req.headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  const real = req.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) {
    const parts = fwd.split(",").map((s) => s.trim()).filter(Boolean);
    // Prefer the rightmost proxy-appended entry so clients cannot trivially spoof the leftmost header value.
    if (parts.length) return parts[parts.length - 1];
  }
  return "local";
}

/** Fixed-window limiter. Returns remaining requests, or -1 when over the limit. */
export async function rateLimit(req: Request, bucket: string, limit: number, windowSeconds: number): Promise<number> {
  if (isAdminRequest(req)) return limit;
  const windowId = Math.floor(Date.now() / 1000 / windowSeconds);
  const n = await store().incr(`rl:${bucket}:${clientIp(req)}:${windowId}`, windowSeconds);
  return n > limit ? -1 : limit - n;
}
