"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const chimneys = [
  {
    name: "Vayar Aurix",
    type: "Disco",
    body: "Curved-glass chimney with a lit display panel and push-button controls.",
    mrp: 23999,
    image: "/images/home/chimney-aurix.webp",
  },
  {
    name: "Vayar Elix",
    type: "Piano",
    body: "Curved-glass chimney with piano-key push buttons, supplied with a flexible exhaust duct.",
    mrp: 25999,
    image: "/images/home/chimney-elix.webp",
  },
  {
    name: "Vayar Evox",
    type: "BLDC",
    body: "Energy-efficient BLDC motor with a digital display and touch controls.",
    mrp: 29999,
    image: "/images/home/chimney-evox.webp",
  },
  {
    name: "Vayar Zenix",
    type: "Touch/Motion",
    body: "Touch panel with motion control for easy, hands-free operation while you cook.",
    mrp: 27999,
    image: "/images/home/chimney-zenix.webp",
  },
]

const filters = ["All chimneys", ...chimneys.map((c) => c.type)]

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`

export default function FeaturedChimneys() {
  const [active, setActive] = useState(filters[0])
  const visible = chimneys.filter((c) => active === filters[0] || c.type === active)

  return (
    <section id="featured" className="scroll-mt-20 bg-ink py-10 text-white lg:py-6">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex items-center gap-5">
          <span className="font-heading text-xl font-medium">Vayar.in</span>
          <span className="h-px flex-1 bg-white/25" aria-hidden />
        </div>

        <h2 className="mt-6 font-heading text-4xl font-bold sm:text-[56px] sm:leading-tight lg:mt-3 lg:text-[44px]">Featured chimneys</h2>
        <p className="mt-1 text-lg text-white/75 sm:text-2xl">Designed for powerful, quieter kitchens.</p>

        <div className="mt-8 flex flex-wrap gap-3 sm:gap-4 lg:mt-5" role="group" aria-label="Filter chimneys">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`rounded-sm border px-5 py-2 text-[17px] transition-colors sm:px-6 ${
                active === f
                  ? "border-brand bg-brand font-semibold text-white"
                  : "border-white/60 text-white/90 hover:border-white hover:bg-white/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-4">
          {visible.map((c) => (
            <article
              key={c.name}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/15 bg-ink-soft"
            >
              <div
                className="relative aspect-[6/5] bg-cover bg-bottom lg:aspect-[2/1]"
                style={{ backgroundImage: "url(/images/home/product-wall.webp)" }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="absolute left-1/2 top-0 max-h-[80%] w-[80%] -translate-x-1/2 object-contain object-top drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-4 lg:pb-4 lg:pt-3">
                <p className="text-sm uppercase tracking-[0.12em] text-white/65">{c.type}</p>
                <h3 className="mt-1 font-heading text-2xl font-semibold">{c.name}</h3>
                <p className="mt-2 text-[15px] leading-snug text-white/80 lg:line-clamp-2">{c.body}</p>
                <p className="mt-auto pt-4 font-heading text-2xl font-bold lg:pt-3">
                  {inr(c.mrp)} <span className="text-sm font-medium text-white/60">MRP</span>
                </p>
                <Link
                  href="/contact"
                  data-enquire={c.name}
                  className="mt-4 flex items-center justify-between rounded-md border border-white/80 px-5 py-2.5 lg:mt-3 lg:py-2 text-[17px] font-semibold transition-colors hover:border-brand hover:bg-brand group-hover:border-brand group-hover:bg-brand"
                >
                  Enquire now <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
