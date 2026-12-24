import Link from "next/link"
import LegalPage from "@/components/legal-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Vayar.in collects, uses and protects the personal information you share when you order or send an enquiry.",
  path: "/privacy-policy",
})

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How Vayar collects, uses and protects the personal information you share with us."
      updated="17 December 2026"
      sections={[
        {
          heading: "Information we collect",
          body: (
            <>
              <p>We collect only what we need to answer your enquiries and fulfil your orders:</p>
              <ul>
                <li>Details you give us, such as your name, mobile number, email address and delivery address.</li>
                <li>Details about your requirement, such as kitchen size and the product you are interested in.</li>
                <li>Basic technical data, such as browser type and pages visited, to keep the website working well.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To respond to enquiries and recommend the right product.</li>
              <li>To process orders, arrange delivery and guide installation.</li>
              <li>To provide warranty service and after-sales support.</li>
              <li>To improve our website, products and service.</li>
            </ul>
          ),
        },
        {
          heading: "Sharing your information",
          body: (
            <p>
              We do not sell your personal information. We share it only with partners who help us serve you, such as
              delivery and installation partners, and only as much as they need. We may also disclose information when
              the law requires it.
            </p>
          ),
        },
        {
          heading: "Keeping it safe",
          body: (
            <p>
              We use reasonable technical and organisational measures to protect your information and keep it only for
              as long as needed for the purposes above or as required by law.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask to access, correct or erase
              your personal data, or withdraw your consent. To make a request, <Link href="/contact">contact us</Link>.
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>,
        },
      ]}
    />
  )
}
