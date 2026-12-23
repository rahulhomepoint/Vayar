"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import PartCard from "@/components/part-card"
import { partCategories, parts } from "@/lib/parts"

// Two parts from each category, interleaved so the slides mix categories.
const picks = [0, 1].flatMap((i) =>
  partCategories.map((c) => parts.filter((p) => p.category === c)[i]).filter(Boolean),
)

const AUTOPLAY_MS = 3500

export default function PartsSlider() {
  const track = useRef<HTMLUListElement>(null)
  const [paused, setPaused] = useState(false)

  // Move by one card; past either end, wrap to the other.
  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const by = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth
    const max = el.scrollWidth - el.clientWidth - 2
    if (dir === 1 && el.scrollLeft >= max) el.scrollTo({ left: 0, behavior: "smooth" })
    else if (dir === -1 && el.scrollLeft <= 2) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" })
    else el.scrollBy({ left: dir * by, behavior: "smooth" })
  }

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") step(1)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [paused])

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 bg-white text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"

  return (
    <section id="parts" className="scroll-mt-20 bg-[#F0F0EE] py-10 text-ink md:py-12">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="border-l-[6px] border-brand pl-5 sm:pl-7">
            <h2 className="font-sans text-4xl font-bold tracking-tight sm:text-5xl lg:text-[44px]">Spare parts</h2>
            <p className="mt-2 text-lg sm:text-xl">Oil channels, pipes, lights, blowers and more for your chimney.</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous parts" onClick={() => step(-1)} className={arrow}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next parts" onClick={() => step(1)} className={arrow}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          aria-label="Spare parts"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 lg:mt-6 [&::-webkit-scrollbar]:hidden"
        >
          {picks.map((p) => (
            <li
              key={p.slug}
              className="flex w-[70%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
            >
              <PartCard part={p} className="w-full" imageClass="aspect-square lg:aspect-[6/5]" />
            </li>
          ))}
        </ul>

        <Link
          href="/parts"
          className="mt-6 inline-flex items-center gap-2 rounded-xl lg:mt-5 bg-brand px-6 py-3 font-heading font-bold text-white transition-colors hover:bg-brand-dark"
        >
          View all {parts.length} parts <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  )
}
