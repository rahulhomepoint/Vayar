"use client"

import { useRef, useState } from "react"
import PartCard from "@/components/part-card"
import { useFadeIn } from "@/hooks/use-fade-in"
import type { Product } from "@/lib/catalogue"

export default function PartsCatalogue({ parts }: { parts: Product[] }) {
  const byCategory = [...parts].sort((a, b) => a.categoryPosition - b.categoryPosition)
  const filters = ["All parts", ...new Set(byCategory.map((p) => p.category))]
  const [active, setActive] = useState("All parts")
  const grid = useRef<HTMLDivElement>(null)
  useFadeIn(grid, active)
  const visible = parts.filter((p) => active === "All parts" || p.category === active)

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter parts">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`rounded-full border px-4 py-1.5 text-[15px] transition-colors ${
              active === f
                ? "border-brand bg-brand font-semibold text-white"
                : "border-ink/25 text-ink/80 hover:border-ink/60"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-ink/60">{visible.length} {visible.length === 1 ? "part" : "parts"}</p>
      <div ref={grid} className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {visible.map((p, i) => (
          <PartCard key={p.id} part={p} number={i + 1} />
        ))}
      </div>
    </div>
  )
}
