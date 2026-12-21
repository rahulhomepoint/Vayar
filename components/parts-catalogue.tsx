"use client"

import { useState } from "react"
import PartCard from "@/components/part-card"
import { partCategories, parts } from "@/lib/parts"

const filters = ["All parts", ...partCategories] as const

export default function PartsCatalogue() {
  const [active, setActive] = useState<(typeof filters)[number]>("All parts")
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
      <p className="mt-5 text-sm text-ink/60">{visible.length} parts</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {visible.map((p) => (
          <PartCard key={p.slug} part={p} />
        ))}
      </div>
    </div>
  )
}
