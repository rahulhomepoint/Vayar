import Link from "next/link"
import JsonLd from "@/components/json-ld"
import PartsCatalogue from "@/components/parts-catalogue"
import { listProducts } from "@/lib/catalogue"
import { breadcrumbData, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Chimney Spare Parts Online",
  description:
    "Oil channels, oil collectors, pipes, lights, filters, blowers and other kitchen chimney spare parts. Cash on delivery from Vayar.in, Kolkata.",
  path: "/parts",
})

export default async function PartsPage() {
  const parts = await listProducts("part")
  return (
    <main className="bg-[#F4F2EE] text-ink">
      <JsonLd data={breadcrumbData({ name: "Spare parts", path: "/parts" })} />
      <header className="bg-ink-warm px-5 pb-12 pt-14 text-white sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <nav className="text-sm text-white/60" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/85">Spare parts</span>
          </nav>
          <h1 className="mt-4 border-l-[6px] border-brand pl-5 font-heading text-4xl font-bold sm:text-5xl">
            Chimney spare parts
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Oil channels, oil collectors, pipes, lights, blowers and more. Not sure which part fits? Ask us before
            you order.
          </p>
        </div>
      </header>
      <PartsCatalogue parts={parts} />
    </main>
  )
}
