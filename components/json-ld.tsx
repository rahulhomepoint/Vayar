// Facts about the page for search engines (schema.org), not shown to visitors.
export default function JsonLd({ data }: { data: object | null }) {
  if (!data) return null
  // "<" is escaped so that a product name can never close the script tag.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
