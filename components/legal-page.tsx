import { phoneHref, phoneText } from "@/lib/contact"
import Link from "next/link"
import type { ReactNode } from "react"

// Shared layout for the policy pages linked from the footer.
// The policy text is a starting template: have it reviewed and filled in
// (company name, address, timelines) before the site goes live.

export type LegalSection = { heading: string; body: ReactNode }

export default function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <main className="bg-[#F4F2EE] text-ink">
      <header className="bg-ink-warm px-5 pb-12 pt-14 text-white sm:px-8">
        <div className="mx-auto max-w-[820px]">
          <nav className="text-sm text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/85">{title}</span>
          </nav>
          <h1 className="mt-4 border-l-[6px] border-brand pl-5 font-heading text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{intro}</p>
          <p className="mt-3 text-sm text-white/55">Last updated: {updated}</p>
        </div>
      </header>

      <div className="mx-auto max-w-[820px] px-5 py-12 sm:px-8 sm:py-16">
        {sections.map((s, i) => (
          <section key={s.heading} className={i ? "mt-10" : ""}>
            <h2 className="font-heading text-2xl font-bold">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-[17px] leading-relaxed text-ink/80 [&_a]:font-medium [&_a]:text-brand [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
              {s.body}
            </div>
          </section>
        ))}

        <div className="mt-14 rounded-2xl bg-white/70 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold">Questions about this policy?</h2>
          <p className="mt-2 text-ink/75">
            Our team is happy to help. Call{" "}
            <a href={phoneHref} className="whitespace-nowrap font-semibold text-ink hover:text-brand">
              {phoneText}
            </a>
            .
          </p>
          <Link
            href="/contact"
            data-enquire=""
            className="mt-5 inline-flex rounded-xl bg-brand px-6 py-3 font-heading font-bold text-white transition-colors hover:bg-brand-dark"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  )
}
