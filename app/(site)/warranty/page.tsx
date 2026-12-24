import Link from "next/link"
import LegalPage from "@/components/legal-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Warranty Policy",
  description: "What the warranty on Vayar kitchen chimneys and spare parts covers, what it does not, and how to claim it.",
  path: "/warranty",
})

export default function WarrantyPage() {
  return (
    <LegalPage
      title="Warranty Policy"
      intro="What your Vayar warranty covers and how to claim it."
      updated="17 December 2026"
      sections={[
        {
          heading: "Warranty period",
          body: (
            <p>
              Every Vayar chimney comes with a manufacturer&apos;s warranty from the date of purchase. The period for
              your model, and any longer cover on specific parts such as the motor, is printed on its warranty card.
            </p>
          ),
        },
        {
          heading: "What is covered",
          body: <p>Defects in materials and manufacturing that appear under normal household use.</p>,
        },
        {
          heading: "What is not covered",
          body: (
            <ul>
              <li>Damage from incorrect installation, misuse, accidents or unauthorised repair.</li>
              <li>Normal wear and consumable parts, such as filters and bulbs.</li>
              <li>Damage from voltage fluctuations, fire, water or other external causes.</li>
              <li>Cosmetic damage that does not affect how the product works.</li>
            </ul>
          ),
        },
        {
          heading: "How to claim",
          body: (
            <p>
              <Link href="/contact">Contact us</Link> with your invoice, the product model and a short description or
              photo of the problem. Our support team will arrange an inspection and repair or replace the faulty part.
            </p>
          ),
        },
      ]}
    />
  )
}
