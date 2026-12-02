import { NextResponse } from "next/server";
import { accessKeyFor } from "@/lib/access";
import { sendReportEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { getReport, hasBuyerAccess, isValidId } from "@/lib/reports";
import { baseUrl } from "@/lib/site";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const GENERIC_OK_MESSAGE = "If that email unlocked this report, we just re-sent your private link.";

/**
 * POST { email } → zero-account access restoration.
 * Always returns the same generic success message so buyer emails cannot be enumerated.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const remaining = await rateLimit(req, "restore", 5, 3600);
  if (remaining < 0) {
    return NextResponse.json({ error: "Too many restore requests. Try again in an hour." }, { status: 429 });
  }

  const { id } = await params;
  if (!isValidId(id)) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }
  const report = await getReport(id);
  if (!report) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  const body = (await req.json().catch(() => ({}))) as { email?: unknown };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const verifiedBuyer = await hasBuyerAccess(report.id, email);
  if (verifiedBuyer) {
    const link = `${baseUrl(req)}/r/${report.id}?k=${accessKeyFor(report.id)}`;
    await sendReportEmail(email, report.domain, link);
  }

  return NextResponse.json({ ok: true, message: GENERIC_OK_MESSAGE });
}
