import Link from "next/link"
import { ArrowRight, CalendarDays, Headset, MapPin } from "lucide-react"

const badges = [
  { icon: CalendarDays, label: "20+ years" },
  { icon: MapPin, label: "Made in India" },
  { icon: Headset, label: "Expert support" },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-warm text-white md:min-h-[min(56.25vw,860px)]">
      <div
        className="absolute inset-0 bg-cover bg-[70%_bottom] opacity-50 md:bg-bottom md:opacity-100"
        style={{ backgroundImage: "url(/images/home/hero-bg.webp)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-28 pt-12 sm:px-8 md:pb-48 lg:px-12">
        <p className="flex items-center gap-4 text-sm uppercase tracking-wide text-white/90 sm:text-lg">
          <span className="h-1 w-14 rounded-full bg-brand" aria-hidden />
          Kitchen chimneys / Made in India
        </p>

        <h1 className="mt-8 font-heading text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-[46px]">
          Cleaner kitchens.
          <br />
          Better <span className="text-brand">air.</span>
        </h1>

        <p className="mt-12 max-w-lg font-heading text-xl leading-snug text-white/95 sm:text-[28px]">
          Powerful kitchen chimneys designed for modern Indian homes.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 rounded-lg bg-brand px-7 py-3.5 text-lg font-medium text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark"
          >
            Shop chimneys <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="#featured"
            className="inline-flex items-center gap-3 rounded-lg border-2 border-white/80 px-6 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10"
          >
            View chimney range <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap items-center gap-y-3 text-[17px]">
          {badges.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center">
              {i > 0 && <span className="mx-6 h-7 w-px bg-white/20" aria-hidden />}
              <Icon className="mr-3 h-6 w-6 text-brand" strokeWidth={1.75} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
