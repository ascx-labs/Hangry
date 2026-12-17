export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function JsonLd({ data }: { readonly data: Record<string, unknown> }) {
  return (
    <script id={`json-ld-${String(data["@type"] ?? "page")}`} type="application/ld+json">
      {serializeJsonLd(data)}
    </script>
  );
}
