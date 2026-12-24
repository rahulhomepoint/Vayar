import Link from "next/link"
import { CalendarDays, Headset, Mail, MapPin, Phone, Truck } from "lucide-react"
import { Logo } from "@/components/navbar"
import { address, email, mapHref, phoneHref, phoneText } from "@/lib/contact"
import { serviceStates, serviceStatesText } from "@/lib/service-area"

// `enquire` links open the site-wide enquiry popup (see enquiry-dialog.tsx); href is the no-JS fallback.
type FooterLink = { label: string; href: string; enquire?: string; rel?: string }

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Kitchen chimneys", href: "/#featured" },
      { label: "Spare parts", href: "/parts" },
      { label: "Pipe systems", href: "/contact", enquire: "Pipe systems" },
      { label: "Custom fabrication", href: "/contact", enquire: "Custom fabrication" },
      { label: "Get a quote", href: "/contact", enquire: "" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Vayar", href: "/#about" },
      { label: "Customer reviews", href: "/#reviews" },
      { label: "FAQs", href: "/#faq" },
      { label: "Contact us", href: "/contact" },
      { label: "Admin login", href: "/admin", rel: "nofollow" },
    ],
  },
  {
    title: "Help & policies",
    links: [
      { label: "Shipping policy", href: "/shipping-policy" },
      { label: "Returns & refunds", href: "/refund-policy" },
      { label: "Warranty", href: "/warranty" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
]

const promises = [
  { icon: CalendarDays, label: "20+ years" },
  { icon: MapPin, label: "Made in India" },
  { icon: Truck, label: `Delivery in ${serviceStates.length} states` },
  { icon: Headset, label: "Expert support" },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-soft text-white">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 pb-12 pt-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10 lg:px-12 lg:pb-14 lg:pt-20">
        <div>
          <Logo className="text-[32px]" />
          <p className="mt-4 max-w-xs text-[17px] leading-relaxed text-white/70">
            Powerful kitchen chimneys, pipe systems and custom fabrication for modern homes in{" "}
            {serviceStatesText}.
          </p>
          <a href={phoneHref} className="mt-5 flex w-fit items-center gap-2.5 text-lg font-semibold hover:text-brand">
            <Phone className="h-5 w-5 text-brand" aria-hidden />
            {phoneText}
          </a>
          <a href={`mailto:${email}`} className="mt-2.5 flex w-fit items-center gap-2.5 text-white/85 hover:text-brand">
            <Mail className="h-5 w-5 shrink-0 text-brand" aria-hidden />
            <span className="break-all">{email}</span>
          </a>
          <a
            href={mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 flex w-fit items-center gap-2.5 text-white/85 hover:text-brand"
          >
            <MapPin className="h-5 w-5 shrink-0 text-brand" aria-hidden />
            {address}
          </a>
          <Link
            href="/contact"
            data-enquire=""
            className="mt-6 inline-flex rounded-xl bg-brand px-6 py-3 font-heading font-bold transition-colors hover:bg-brand-dark"
          >
            Enquire now
          </Link>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-heading text-lg font-bold">{col.title}</h2>
            <span className="mt-2 block h-0.5 w-8 rounded-full bg-brand" aria-hidden />
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    data-enquire={link.enquire}
                    rel={link.rel}
                    className="text-[16px] text-white/75 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <ul className="mx-auto grid max-w-[1280px] grid-cols-2 gap-4 px-5 py-6 text-[15px] text-white/80 sm:px-8 md:flex md:justify-between lg:px-12">
          {promises.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5">
              <Icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-6 text-sm text-white/55 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>© {new Date().getFullYear()} Vayar.in. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-brand">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-brand">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-brand">
              Refunds
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
