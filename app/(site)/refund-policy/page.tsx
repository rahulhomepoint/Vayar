import Link from "next/link"
import LegalPage from "@/components/legal-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Returns & Refunds",
  description: "How to return a kitchen chimney or spare part bought on Vayar.in, and how refunds work if something is wrong.",
  path: "/refund-policy",
})

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Returns & Refunds"
      intro="What to do if something is wrong with your order."
      updated="17 December 2026"
      sections={[
        {
          heading: "Damaged, defective or wrong products",
          body: (
            <p>
              If your product arrives damaged, defective or different from what you ordered, tell us within 48 hours of
              delivery with photos of the product and packaging. We will arrange a replacement or a refund after
              inspection.
            </p>
          ),
        },
        {
          heading: "Returns",
          body: (
            <>
              <p>To be accepted for return, a product must be:</p>
              <ul>
                <li>Unused and not installed.</li>
                <li>In its original packaging with all parts, manuals and accessories.</li>
              </ul>
              <p>Custom-fabricated and made-to-order products cannot be returned unless they are defective.</p>
            </>
          ),
        },
        {
          heading: "Cancellations",
          body: (
            <p>
              You can cancel an order free of charge before it ships. Once it has shipped, the returns terms above
              apply.
            </p>
          ),
        },
        {
          heading: "Refunds",
          body: (
            <p>
              Approved refunds are made to your original payment method, usually within 7–10 business days after we
              receive and inspect the product.
            </p>
          ),
        },
        {
          heading: "How to start a return",
          body: (
            <p>
              <Link href="/contact">Contact us</Link> with your order details and photos, and our team will guide you
              through the next steps.
            </p>
          ),
        },
      ]}
    />
  )
}
