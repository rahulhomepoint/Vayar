"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { productPath } from "@/lib/product-path"
import type { Product } from "@/lib/catalogue"
import AddToCart from "@/components/shop/add-to-cart"
import NumberBadge from "@/components/shop/number-badge"
import Price from "@/components/shop/price"
import { useFadeIn } from "@/hooks/use-fade-in"
import { stepByCard } from "@/lib/utils"

export default function FeaturedChimneys({ chimneys }: { chimneys: Product[] }) {
  const filters = ["All chimneys", ...new Set(chimneys.map((c) => c.category))]
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(filters[0])
  useFadeIn(track, active)
  const visible = chimneys.filter((c) => active === filters[0] || c.category === active)
  // More than four: on desktop they become one sliding row, so the section keeps its height.
  const slides = visible.length > 4

  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:border-brand hover:bg-brand"

  return (
    <section id="featured" className="scroll-mt-20 bg-ink py-10 text-white lg:py-6">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex items-center gap-5">
          <span className="font-heading text-xl font-medium">Vayar.in</span>
          <span className="h-px flex-1 bg-white/25" aria-hidden />
        </div>

        <h2 className="mt-6 font-heading text-4xl font-bold sm:text-[56px] sm:leading-tight lg:mt-3 lg:text-[44px]">Featured chimneys</h2>
        <p className="mt-1 text-lg text-white/75 sm:text-2xl">Designed for powerful, quieter kitchens.</p>

        <div className="mt-8 flex items-center gap-4 lg:mt-5">
        <div
          className="flex flex-1 flex-wrap gap-3 sm:gap-4 lg:flex-nowrap lg:overflow-x-auto lg:[scrollbar-width:none]"
          role="group"
          aria-label="Filter chimneys"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`shrink-0 whitespace-nowrap rounded-sm border px-5 py-2 text-[17px] transition-colors sm:px-6 ${
                active === f
                  ? "border-brand bg-brand font-semibold text-white"
                  : "border-white/60 text-white/90 hover:border-white hover:bg-white/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
          {slides && (
            <div className="hidden gap-3 lg:flex">
              <button type="button" aria-label="Previous chimneys" onClick={() => stepByCard(track.current, -1)} className={arrow}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Next chimneys" onClick={() => stepByCard(track.current, 1)} className={arrow}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={track}
          className={`mt-8 grid gap-4 sm:grid-cols-2 lg:mt-5 ${
            slides
              ? "lg:auto-cols-[calc((100%-3rem)/4)] lg:grid-flow-col lg:grid-cols-none lg:overflow-x-auto lg:[scrollbar-width:none]"
              : "lg:grid-cols-4"
          }`}
        >
          {visible.map((c, i) => (
            <article
              key={c.id}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-white/15 bg-ink-soft"
            >
              <NumberBadge number={i + 1} />
              <Link
                href={productPath(c)}
                className="relative block aspect-[6/5] bg-cover bg-bottom lg:aspect-[2/1]"
                style={{ backgroundImage: "url(/images/home/product-wall.webp)" }}
              >
                <img
                  src={c.image}
                  alt={`${c.name}, ${c.category} kitchen chimney`}
                  loading="lazy"
                  className="absolute left-1/2 top-0 max-h-[80%] w-[80%] -translate-x-1/2 object-contain object-top drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </Link>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-4 lg:pb-4 lg:pt-3">
                <p className="text-sm uppercase tracking-[0.12em] text-white/65">{c.category}</p>
                <h3 className="mt-1 font-heading text-2xl font-semibold">
                  <Link href={productPath(c)} className="hover:text-brand">
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-snug text-white/80 lg:line-clamp-2">{c.body}</p>
                <Price product={c} className="mt-auto pt-4 text-2xl lg:pt-3" />
                <div className="mt-4 grid grid-cols-[4fr_3fr] gap-2 lg:mt-3 lg:text-[15px] xl:text-base">
                  <AddToCart product={c} className="py-2.5 lg:py-2" />
                  <Link
                    href="/contact"
                    data-enquire={c.name}
                    className="rounded-lg border border-white/60 py-2.5 text-center font-semibold transition-colors hover:border-brand hover:bg-brand lg:py-2"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
