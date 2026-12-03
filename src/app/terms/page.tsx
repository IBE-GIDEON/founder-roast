import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LegalPage } from "@/components/LegalPage";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { CHARGES_IN_USD, CONTACT_EMAIL, CONTACT_LABEL, CURRENCY_NAME, PRICE_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Refunds",
  description: "Founder Roast terms of service, acceptable use, and 7-day money-back guarantee.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  const contact = CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_LABEL}</a> : "the contact address on this site";
  return (
    <LegalPage title="Terms & refunds" updated="November 16, 2026">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({
              name: "Terms & Refunds · Founder Roast",
              description: "Founder Roast terms of service, acceptable use, and 7-day money-back guarantee.",
              path: "/terms",
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Terms & Refunds", path: "/terms" },
            ]),
          ],
        }}
      />
      <p>
        Founder Roast analyses public web pages with automated tools and AI and gives you an opinion on them. By using the site you agree to these
        terms.
      </p>
      <h2>What you&apos;re buying</h2>
      <p>
        The free roast gives you an overall score and a short verdict. The full report ({PRICE_LABEL}, one-time) unlocks detailed scores, issues
        and fixes, a growth plan, a rewritten hero section and a PDF for that one URL. There is no subscription.
      </p>
      {!CHARGES_IN_USD && (
        <p>
          Prices are shown in US dollars. Payments are processed by Paystack in {CURRENCY_NAME} at the day&apos;s exchange rate, and your bank
          converts the amount. Your bank may add its own foreign-transaction fee.
        </p>
      )}
      <h2>It&apos;s an opinion, not a guarantee</h2>
      <p>
        Scores and suggestions are generated automatically and can be wrong. They are not professional, legal or financial advice, and we
        don&apos;t guarantee any change in traffic, conversion or revenue.
      </p>
      <h2>Refunds</h2>
      <p>
        Every full report comes with a 7-day money-back guarantee: if you don&apos;t get at least 3 actionable fixes you hadn&apos;t thought of, or
        your report fails to generate or is broken, email {contact} within 7 days of purchase and we&apos;ll refund you in full.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Only submit public URLs. Don&apos;t try to use the service to reach private networks, overload other people&apos;s sites, or get around
        rate limits. We may block abuse.
      </p>
      <h2>Sharing</h2>
      <p>
        Public report links show the free score and verdict. Full reports live at a private link shown after payment; anyone you give that link to
        can read the report.
      </p>
      <h2>Contact</h2>
      <p>Questions: {contact}.</p>
    </LegalPage>
  );
}
