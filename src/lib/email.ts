import "server-only";
import { configuredSiteUrl, CONTACT_EMAIL, PRICE_LABEL, scoreColor, SITE_NAME } from "./site";
import type { BlindSpot } from "./types";

const escHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Sends raw HTML via Gmail SMTP (free, ~500/day) or Resend.
 * Silently returns false if neither transport is configured.
 */
async function sendRaw(to: string, subject: string, html: string): Promise<boolean> {
  if (!to) return false;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const key = process.env.RESEND_API_KEY;
  if (!(smtpUser && smtpPass) && !key) return false;
  // Replies from buyers go to the support inbox, even when a different Gmail does the sending.
  const replyTo = CONTACT_EMAIL || undefined;
  try {
    if (smtpUser && smtpPass) {
      const nodemailer = await import("nodemailer");
      const port = Number(process.env.SMTP_PORT || 465);
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass.replace(/\s+/g, "") },
      });
      await transport.sendMail({ from: `${SITE_NAME} <${smtpUser}>`, to, replyTo, subject, html });
      return true;
    }
    const from = process.env.EMAIL_FROM || `${SITE_NAME} <onboarding@resend.dev>`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    return res.ok;
  } catch (e) {
    console.error("[email] failed", (e as Error).message);
    return false;
  }
}

async function send(to: string, subject: string, title: string, intro: string, button: string, link: string): Promise<boolean> {
  const safeLink = escHtml(link);
  const html = `
  <div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#0e1116">
    <h1 style="font-size:22px;margin:0 0 12px">${escHtml(title)}</h1>
    <p style="font-size:15px;line-height:1.6;color:#3b4250">${escHtml(intro)}</p>
    <p style="margin:24px 0"><a href="${safeLink}" style="background:#0e1116;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600">${escHtml(button)}</a></p>
    <p style="font-size:13px;color:#6b7280;word-break:break-all">${safeLink}</p>
    <p style="font-size:13px;color:#6b7280">Anyone with this link can open it, so share it carefully.</p>
  </div>`;
  return sendRaw(to, subject, html);
}

/** Ops check: emails the support inbox only (never an arbitrary address). */
export function sendTestEmail() {
  return send(
    CONTACT_EMAIL,
    `${SITE_NAME}: live email test`,
    "Live email is working",
    "This came from the live Founder Roast site. Buyers will receive their private report links like this.",
    "Open Founder Roast",
    configuredSiteUrl() || "https://founder-roast.vercel.app",
  );
}

/** Sends the buyer their private report link via Gmail SMTP or Resend. Silently skipped if neither is configured. */
export function sendReportEmail(to: string, domain: string, link: string) {
  return send(
    to,
    `Your full roast of ${domain}`,
    `Your full roast of ${domain} is ready`,
    "Thanks for buying the full report. Here's your private link. Bookmark it, it's how you get back in:",
    "Open my full report",
    link,
  );
}

export function sendFixCheckEmail(to: string, domain: string, link: string) {
  return send(
    to,
    `Your fix check for ${domain}`,
    `Your fix check for ${domain} is paid`,
    "If the check didn't start after payment, use this link to run it. It only re-checks the findings from your original roast:",
    "Run my fix check",
    link,
  );
}

/** Sends an unpaid visitor their free roast summary, Blind Spot #1, Blind Spot #2 title, and unlock link. */
export function sendLeadRoastEmail(input: {
  to: string;
  domain: string;
  overall: number;
  verdict: string;
  roast: string;
  firstBlindSpot: BlindSpot | null;
  secondBlindSpotTitle: string | null;
  link: string;
}) {
  const { to, domain, overall, verdict, roast, firstBlindSpot, secondBlindSpotTitle, link } = input;
  const safeLink = escHtml(link);
  const color = scoreColor(overall);
  const bs1Html = firstBlindSpot
    ? `
    <div style="margin:20px 0;padding:16px;border:1px solid #e6e9ef;border-radius:8px;background:#fafbfc">
      <p style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6b7280;margin:0 0 6px">Blind spot #01</p>
      <p style="font-size:15px;font-weight:600;margin:0 0 8px;color:#0e1116">${escHtml(firstBlindSpot.title)}</p>
      <p style="font-size:13.5px;line-height:1.55;color:#5b6474;margin:0 0 6px"><strong>Evidence:</strong> ${escHtml(firstBlindSpot.evidence)}</p>
      <p style="font-size:13.5px;line-height:1.55;color:#0e1116;margin:0"><strong>Fix:</strong> ${escHtml(firstBlindSpot.fix)}</p>
    </div>`
    : "";
  const bs2Html = secondBlindSpotTitle
    ? `
    <div style="margin:16px 0 20px;padding:14px 16px;border:1px solid #fecdca;border-radius:8px;background:#fffbfa">
      <p style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#b42318;margin:0 0 4px">Sneak peek · Blind spot #02</p>
      <p style="font-size:14.5px;font-weight:600;margin:0 0 4px;color:#0e1116">${escHtml(secondBlindSpotTitle)}</p>
      <p style="font-size:12.5px;color:#5b6474;margin:0">Unlock the full report to see the exact evidence, fix, competitor teardown, growth plan, and rewritten hero.</p>
    </div>`
    : "";

  const html = `
  <div style="font-family:Inter,Arial,sans-serif;max-width:540px;margin:0 auto;padding:32px 24px;color:#0e1116">
    <p style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6b7280;margin:0 0 8px">${escHtml(SITE_NAME)} · ${escHtml(domain)}</p>
    <h1 style="font-size:24px;line-height:1.25;margin:0 0 10px">${escHtml(verdict)}</h1>
    <p style="font-size:14px;margin:0 0 16px">Overall score: <strong style="font-size:18px;color:${color}">${overall}/100</strong></p>
    <blockquote style="margin:0 0 20px;padding-left:14px;border-left:3px solid #0e1116;font-size:14.5px;line-height:1.6;color:#3b4250">${escHtml(roast)}</blockquote>
    ${bs1Html}
    ${bs2Html}
    <p style="margin:24px 0 12px"><a href="${safeLink}" style="display:inline-block;background:#0e1116;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px">Unlock full report (${escHtml(PRICE_LABEL)})</a></p>
    <p style="font-size:12.5px;color:#6b7280;word-break:break-all;margin:0">${safeLink}</p>
  </div>`;

  return sendRaw(to, `${domain} scored ${overall}/100 — your Founder Roast summary`, html);
}

/** Alerts the founder/ops inbox whenever an automatic Paystack 50% Fix Check refund fails. */
export function sendAdminRefundAlert(
  reportDomain: string,
  reference: string,
  amountLabel: string,
  reason: string,
): Promise<boolean> {
  const html = `
  <div style="font-family:Inter,Arial,sans-serif;max-width:540px;margin:0 auto;padding:28px 24px;color:#0e1116">
    <p style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#b42318;margin:0 0 8px">Action required · Manual refund</p>
    <h1 style="font-size:20px;line-height:1.3;margin:0 0 12px">Automatic 50% Fix Check refund failed for ${escHtml(reportDomain)}</h1>
    <p style="font-size:14px;line-height:1.6;color:#3b4250;margin:0 0 16px">
      This buyer cleared all findings on their Fix Check, but Paystack rejected the automatic half refund. Please process it manually in the Paystack dashboard.
    </p>
    <table style="width:100%;border-collapse:collapse;font-size:13.5px;border:1px solid #e6e9ef">
      <tr><td style="padding:8px 12px;border-bottom:1px solid #e6e9ef;color:#5b6474;width:130px">Site</td><td style="padding:8px 12px;border-bottom:1px solid #e6e9ef;font-weight:600">${escHtml(reportDomain)}</td></tr>
      <tr><td style="padding:8px 12px;border-bottom:1px solid #e6e9ef;color:#5b6474">Reference</td><td style="padding:8px 12px;border-bottom:1px solid #e6e9ef;font-family:monospace">${escHtml(reference)}</td></tr>
      <tr><td style="padding:8px 12px;border-bottom:1px solid #e6e9ef;color:#5b6474">Refund owed</td><td style="padding:8px 12px;border-bottom:1px solid #e6e9ef;font-weight:600">${escHtml(amountLabel)}</td></tr>
      <tr><td style="padding:8px 12px;color:#5b6474">Failure reason</td><td style="padding:8px 12px;color:#b42318">${escHtml(reason)}</td></tr>
    </table>
    <p style="font-size:12px;color:#6b7280;margin:16px 0 0">Stored in KV under <code>refund:manual:${escHtml(reference)}</code>.</p>
  </div>`;
  return sendRaw(CONTACT_EMAIL, `[${SITE_NAME}] Manual refund needed: ${reportDomain} (${amountLabel})`, html);
}
