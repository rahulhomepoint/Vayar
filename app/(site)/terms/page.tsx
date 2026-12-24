import Link from "next/link"
import LegalPage from "@/components/legal-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply when you use the Vayar.in website and buy kitchen chimneys and spare parts from us.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms that apply when you use the Vayar.in website and buy our products."
      updated="17 December 2026"
      sections={[
        {
          heading: "Using this website",
          body: (
            <p>
              By using Vayar.in you agree to these terms. Please use the website lawfully and do not attempt to disrupt
              it or misuse its content.
            </p>
          ),
        },
        {
          heading: "Products and prices",
          body: (
            <p>
              Prices are in Indian rupees and include applicable taxes unless stated otherwise. Product
              images are for illustration; actual finish may vary slightly. We may update prices and specifications
              without notice, but the price confirmed at the time of your order applies.
            </p>
          ),
        },
        {
          heading: "Orders",
          body: (
            <p>
              An order is confirmed once we accept it and share a confirmation with you. We may decline or cancel an
              order, for example if a product is unavailable or details cannot be verified; any amount paid is then
              refunded in full.
            </p>
          ),
        },
        {
          heading: "Delivery, returns and warranty",
          body: (
            <p>
              Delivery, returns and warranty are covered by our <Link href="/shipping-policy">Shipping Policy</Link>,{" "}
              <Link href="/refund-policy">Returns &amp; Refunds Policy</Link> and{" "}
              <Link href="/warranty">Warranty Policy</Link>.
            </p>
          ),
        },
        {
          heading: "Installation and use",
          body: (
            <p>
              Install and use products as described in the user manual and our installation guidance. Damage caused by
              incorrect installation, misuse or unauthorised repair is not our responsibility.
            </p>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <p>
              The Vayar name, logo, product designs, images and text on this website belong to Vayar and may not be
              used without permission.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: <p>These terms are governed by the laws of India.</p>,
        },
      ]}
    />
  )
}
