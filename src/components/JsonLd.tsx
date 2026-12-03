import { serializeJsonLd } from "@/lib/seo";

/** Renders a safely escaped application/ld+json structured data script tag for Google Rich Results. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
