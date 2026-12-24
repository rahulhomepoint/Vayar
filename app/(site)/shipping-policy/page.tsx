import LegalPage from "@/components/legal-page"
import { pageMetadata } from "@/lib/seo"
import { serviceStatesText } from "@/lib/service-area"

export const metadata = pageMetadata({
  title: "Shipping Policy",
  description: `Where and how Vayar.in delivers kitchen chimneys and spare parts in ${serviceStatesText}.`,
  path: "/shipping-policy",
})

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      intro="How and when your Vayar order reaches you."
      updated="23 December 2026"
      sections={[
        {
          heading: "Where we deliver",
          body: (
            <p>
              We currently deliver only in {serviceStatesText}. If your pin code in these states is hard to reach, our
              team will contact you to confirm.
            </p>
          ),
        },
        {
          heading: "Dispatch and delivery time",
          body: (
            <p>
              Most orders ship within 2–3 business days and arrive within a week. Remote locations and custom
              fabrication orders can take longer; we will share the expected date when we confirm your order.
            </p>
          ),
        },
        {
          heading: "Tracking",
          body: <p>Once your order ships, we will share its tracking details by SMS or email.</p>,
        },
        {
          heading: "Receiving your order",
          body: (
            <p>
              Please check the package when it arrives. If the box is damaged or a part is missing, note it on the
              delivery receipt and tell us within 48 hours with photos so we can resolve it quickly.
            </p>
          ),
        },
      ]}
    />
  )
}
