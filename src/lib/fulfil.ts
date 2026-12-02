import "server-only";
import { accessKeyFor } from "./access";
import { sendFixCheckEmail, sendReportEmail } from "./email";
import { PAYSTACK_CURRENCY, type Verified } from "./paystack";
import { createRecheckPayment, type RecheckPayment } from "./recheck";
import { minimumCents } from "./pricing";
import { getReport, recordPurchase } from "./reports";
import { RECHECK_USD_CENTS } from "./site";
import { getJSON, store } from "./store";

export interface CheckoutRecord {
  reportId: string;
  kind: "report" | "recheck";
  amount: number;
  currency: string;
  usdCents: number;
  createdAt?: string;
}

const EMAILED_TTL = 60 * 60 * 24 * 365;

/**
 * Checks a verified Paystack payment really is the product it claims to be, for this report.
 * Prefers the exact `checkout:${reference}` snapshot stored at checkout initialization so
 * exchange-rate drift or subsequent price updates never reject a paying buyer.
 */
export async function validPayment(v: Verified, kind: "report" | "recheck", reportId: string) {
  if (!(reportId && v.paid && v.kind === kind && v.reportId === reportId)) return false;
  const saved = v.reference ? await getJSON<CheckoutRecord>(`checkout:${v.reference}`) : null;
  if (saved) {
    return (
      saved.reportId === reportId &&
      saved.kind === kind &&
      v.currency === saved.currency &&
      v.amount >= saved.amount
    );
  }
  if (v.currency !== PAYSTACK_CURRENCY) return false;
  return v.amount >= (await minimumCents(kind));
}

/**
 * Sends a purchase email if not already delivered (`emailed:${reference}`).
 * Only marks `emailed:${reference}` when the send actually returns `true`, so if the callback
 * email fails, Paystack's backup webhook will retry sending it.
 */
async function sendEmailReliably(reference: string, sendFn: () => Promise<boolean>): Promise<boolean> {
  if (!reference) return sendFn();
  const key = `emailed:${reference}`;
  if (await store().get(key)) return true;
  const sent = await sendFn();
  if (sent) await store().set(key, "1", EMAILED_TTL);
  return sent;
}

/** Full report bought: record it once and reliably email the private link. Safe to call from both callback and webhook. */
export async function fulfilReport(
  v: Verified,
  base: string,
  sendFn: typeof sendReportEmail = sendReportEmail,
) {
  await recordPurchase({
    sessionId: v.reference,
    reportId: v.reportId,
    email: v.email,
    amount: v.amount,
    createdAt: new Date().toISOString(),
  });
  const report = await getReport(v.reportId);
  const email = v.email;
  if (email && report) {
    await sendEmailReliably(v.reference, () =>
      sendFn(email, report.domain, `${base}/r/${v.reportId}?k=${accessKeyFor(v.reportId)}`),
    );
  }
}

/** Fix check bought: create (or reuse) its run token and reliably email the start link. */
export async function fulfilRecheck(
  v: Verified,
  base: string,
  sendFn: typeof sendFixCheckEmail = sendFixCheckEmail,
): Promise<RecheckPayment> {
  await recordPurchase({
    sessionId: v.reference,
    reportId: v.reportId,
    email: v.email,
    amount: v.amount,
    createdAt: new Date().toISOString(),
  });
  const saved = v.reference ? await getJSON<CheckoutRecord>(`checkout:${v.reference}`) : null;
  const pay = await createRecheckPayment({
    reportId: v.reportId,
    reference: v.reference,
    amount: v.amount,
    usdCents: saved?.usdCents ?? RECHECK_USD_CENTS,
    dev: false,
  });
  const report = await getReport(v.reportId);
  const email = v.email;
  if (email && report) {
    await sendEmailReliably(v.reference, () => sendFn(email, report.domain, `${base}/roast?check=${pay.token}`));
  }
  return pay;
}
