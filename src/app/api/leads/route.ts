import { NextResponse } from "next/server";
import { sendLeadRoastEmail } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { getReport, isValidId } from "@/lib/reports";
import { baseUrl } from "@/lib/site";
import { getJSON, setJSON, store } from "@/lib/store";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const LEAD_TTL = 60 * 60 * 24 * 365;
const MAX_LEADS_LIST = 2000;

interface LeadRecord {
  email: string;
  reportId: string;
  domain: string;
  overall: number;
  createdAt: string;
}

/**
 * POST { email, reportId } → captures an unpaid visitor's email, persists it in KV under
 * lead:${reportId}:${email} + leads:list, and emails their free roast summary + Blind Spot #2 title.
 */
export async function POST(req: Request) {
  const remaining = await rateLimit(req, "leads", 5, 3600);
  if (remaining < 0) {
    return NextResponse.json({ error: "Too many email requests. Try again in an hour." }, { status: 429 });
  }

  const body = (await req.json().catch(() => ({}))) as { email?: unknown; reportId?: unknown };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const reportId = typeof body.reportId === "string" ? body.reportId.trim() : "";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!reportId || !isValidId(reportId)) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  const report = await getReport(reportId);
  if (!report) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  const lead: LeadRecord = {
    email,
    reportId: report.id,
    domain: report.domain,
    overall: report.overall,
    createdAt: new Date().toISOString(),
  };

  const leadKey = `lead:${report.id}:${email}`;
  const isNew = await store().setNX(leadKey, JSON.stringify(lead), LEAD_TTL);
  if (isNew) {
    const existing = (await getJSON<LeadRecord[]>("leads:list")) || [];
    const keyOf = (l: LeadRecord) => `${l.reportId}:${l.email}`;
    const deduped = existing.filter((l) => keyOf(l) !== keyOf(lead));
    deduped.push(lead);
    const trimmed = deduped.length > MAX_LEADS_LIST ? deduped.slice(-MAX_LEADS_LIST) : deduped;
    await setJSON("leads:list", trimmed, LEAD_TTL);
    await store().incr("stats:leads", LEAD_TTL);
  }

  const link = `${baseUrl(req)}/r/${report.id}`;
  const emailed = await sendLeadRoastEmail({
    to: email,
    domain: report.domain,
    overall: report.overall,
    verdict: report.verdict,
    roast: report.roast,
    firstBlindSpot: report.blindSpots[0] ?? null,
    secondBlindSpotTitle: report.blindSpots[1]?.title ?? null,
    link,
  });

  return NextResponse.json({ ok: true, emailed });
}
