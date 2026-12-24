import type { Metadata } from "next"
import Link from "next/link"
import SiteShell from "@/components/site-shell"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <SiteShell>
      <main className="bg-[#F4F2EE] px-5 py-28 text-center text-ink">
        <h1 className="font-heading text-4xl font-bold">Page not found</h1>
        <p className="mt-3 text-lg text-ink/75">This page does not exist or has moved.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-brand px-6 py-3 font-heading font-bold text-white hover:bg-brand-dark"
        >
          Go to home page
        </Link>
      </main>
    </SiteShell>
  )
}
