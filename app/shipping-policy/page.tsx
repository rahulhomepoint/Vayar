import type { Metadata } from "next"
import LegalPage from "@/components/legal-page"

export const metadata: Metadata = { title: "Shipping Policy | Vayar.in" }

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      intro="How and when your Vayar order reaches you."
      updated="17 December 2026"
      sections={[
        {
          heading: "Where we deliver",
          body: <p>We deliver across India. If your pin code is hard to reach, our team will contact you to confirm.</p>,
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
