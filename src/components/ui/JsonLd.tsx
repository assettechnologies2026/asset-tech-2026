export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Data is built from static, trusted objects; "<" is escaped defensively.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
