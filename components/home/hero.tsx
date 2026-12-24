import Link from "next/link"
import { ArrowRight, CalendarDays, Headset, MapPin } from "lucide-react"

const badges = [
  { icon: CalendarDays, label: "20+ years" },
  { icon: MapPin, label: "Made in India" },
  { icon: Headset, label: "Expert support" },
]

// Phones get a portrait photo with the copy centred above the chimney and the
// buttons in one row below it; from md up the copy sits left of the landscape photo.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-warm text-white max-md:aspect-[941/1672] md:flex md:min-h-[min(56.25vw,90svh)] md:items-center">
      {/* The photo is the first big thing on the page: start loading it before the CSS asks for it. */}
      <link
        rel="preload"
        as="image"
        href="/images/home/hero-mobile.webp"
        media="(max-width: 767.98px)"
        fetchPriority="high"
      />
      <link rel="preload" as="image" href="/images/home/hero-bg.webp" media="(min-width: 768px)" fetchPriority="high" />
      <div
        className="fade-edges absolute inset-0 bg-cover bg-bottom md:hidden"
        style={{ backgroundImage: "url(/images/home/hero-mobile.webp)" }}
        aria-hidden
      />
      <div
        className="fade-edges absolute inset-0 hidden bg-cover bg-center md:block"
        style={{ backgroundImage: "url(/images/home/hero-bg.webp)" }}
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col px-4 pb-6 pt-8 text-center max-md:absolute max-md:inset-0 sm:px-8 md:block md:w-full md:px-8 md:py-10 md:text-left lg:px-12">
        <p className="mx-auto rounded-full bg-brand px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink sm:text-sm md:mx-0 md:flex md:items-center md:gap-4 md:rounded-none md:bg-transparent md:p-0 md:text-lg md:font-normal md:text-white/90">
          <span className="hidden h-1 w-14 rounded-full bg-brand md:block" aria-hidden />
          Kitchen chimneys / Made in India
        </p>

        <h1 className="mt-4 font-heading text-[34px] font-bold leading-[1.05] sm:text-5xl md:mt-8 lg:text-[46px]">
          Cleaner kitchens.
          <br />
          Better <span className="text-brand">air.</span>
        </h1>

        <p className="mt-12 hidden max-w-lg font-heading text-[28px] leading-snug text-white/95 md:block">
          Powerful kitchen chimneys designed for modern Indian homes.
        </p>

        <div className="mt-auto flex gap-3 md:mt-8 md:flex-wrap md:gap-4">
          <Link
            href="/#featured"
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-4 py-3 text-base font-semibold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-dark md:flex-none md:gap-3 md:rounded-lg md:px-7 md:py-3.5 md:text-lg md:font-medium"
          >
            Shop chimneys <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="#featured"
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/80 bg-ink-warm/40 px-4 py-2.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 md:flex-none md:gap-3 md:rounded-lg md:bg-transparent md:px-6 md:py-3 md:text-lg md:font-medium md:backdrop-blur-none"
          >
            <span className="md:hidden">View range</span>
            <span className="hidden md:inline">View chimney range</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <ul className="mt-4 flex items-center justify-center whitespace-nowrap text-[13px] md:mt-8 md:flex-wrap md:justify-start md:gap-y-3 md:text-[17px]">
          {badges.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center">
              {i > 0 && <span className="mx-2.5 h-5 w-px bg-white/25 md:mx-6 md:h-7" aria-hidden />}
              <Icon className="mr-1.5 h-4 w-4 text-brand md:mr-3 md:h-6 md:w-6" strokeWidth={1.75} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
