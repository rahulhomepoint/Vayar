"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Star, StarHalf } from "lucide-react"

type Filter = "all" | "wall" | "auto" | "60" | "90"

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All chimneys" },
  { id: "wall", label: "Wall-mounted" },
  { id: "auto", label: "Auto-clean" },
  { id: "60", label: "60 cm" },
  { id: "90", label: "90 cm" },
]

const chimneys = [
  {
    name: "Vayar Aurix 60",
    type: "Curved-glass",
    tags: ["wall", "60"],
    body: "Elegant curved-glass design with push-button controls and efficient smoke extraction.",
    rating: 4.5,
    reviews: 1248,
    image: "/images/home/chimney-aurix.webp",
  },
  {
    name: "Vayar Zenix 90",
    type: "Wall-mounted",
    tags: ["wall", "90"],
    body: "Wide 90 cm coverage with touch controls and powerful suction for larger kitchens.",
    rating: 4.6,
    reviews: 2317,
    image: "/images/home/chimney-zenix.webp",
  },
  {
    name: "Vayar Evox 90",
    type: "Auto-clean",
    tags: ["wall", "auto", "90"],
    body: "Hassle-free auto-clean with a digital display and long-lasting performance.",
    rating: 4.7,
    reviews: 3104,
    image: "/images/home/chimney-evox.webp",
  },
]

function Rating({ value, count }: { value: number; count: number }) {
  return (
    <div className="flex items-center gap-2 text-[15px] text-white/90">
      <span className="flex text-brand" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) =>
          value >= i ? (
            <Star key={i} className="h-4 w-4 fill-current" />
          ) : value >= i - 0.5 ? (
            <StarHalf key={i} className="h-4 w-4 fill-current" />
          ) : (
            <Star key={i} className="h-4 w-4 text-white/30" />
          ),
        )}
      </span>
      <span>
        {value} ({count.toLocaleString("en-IN")})
      </span>
      <span className="sr-only">
        Rated {value} out of 5 from {count} reviews
      </span>
    </div>
  )
}

export default function FeaturedChimneys() {
  const [active, setActive] = useState<Filter>("all")
  const visible = chimneys.filter((c) => active === "all" || c.tags.includes(active))

  return (
    <section id="featured" className="scroll-mt-20 bg-ink py-10 text-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex items-center gap-5">
          <span className="font-heading text-xl font-medium">Vayar.in</span>
          <span className="h-px flex-1 bg-white/25" aria-hidden />
        </div>

        <h2 className="mt-6 font-heading text-4xl font-bold sm:text-[56px] sm:leading-tight">Featured chimneys</h2>
        <p className="mt-1 text-lg text-white/75 sm:text-2xl">Designed for powerful, quieter kitchens.</p>

        <div className="mt-8 flex flex-wrap gap-4" role="group" aria-label="Filter chimneys">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              aria-pressed={active === f.id}
              className={`rounded-sm border px-6 py-2 text-[17px] transition-colors ${
                active === f.id
                  ? "border-brand bg-brand font-semibold text-white"
                  : "border-white/60 text-white/90 hover:border-white hover:bg-white/5"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <article
              key={c.name}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/15 bg-ink-soft"
            >
              <div
                className="relative aspect-[6/5] bg-cover bg-bottom"
                style={{ backgroundImage: "url(/images/home/product-wall.webp)" }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="absolute left-1/2 top-0 w-[80%] -translate-x-1/2 drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <p className="text-sm uppercase tracking-[0.12em] text-white/65">{c.type}</p>
                <h3 className="mt-1 font-heading text-2xl font-semibold">{c.name}</h3>
                <p className="mt-2 text-[15px] leading-snug text-white/80">{c.body}</p>
                <div className="mt-3">
                  <Rating value={c.rating} count={c.reviews} />
                </div>
                <Link
                  href="/products"
                  className="mt-5 flex items-center justify-between rounded-md border border-white/80 px-5 py-2.5 text-[17px] font-semibold transition-colors hover:border-brand hover:bg-brand group-hover:border-brand group-hover:bg-brand"
                >
                  View product <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </article>
          ))}
          {visible.length === 0 && (
            <p className="text-white/70">No chimneys match this filter yet.</p>
          )}
        </div>
      </div>
    </section>
  )
}
