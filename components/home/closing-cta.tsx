import type { CSSProperties } from "react"
import Link from "next/link"
import { serviceStates } from "@/lib/service-area"

// From md up the section keeps the reference's 2000:1012 ratio and sizes everything
// in vw, so the text always sits below the chimney instead of over it.
export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-[#2A201B] text-[#FFF8EE] md:h-[calc(var(--u)*50.6)]"
      style={{ "--u": "min(1vw, 1.78svh)" } as CSSProperties}>
      <img
        src="/images/home/closing-bg.webp"
        alt=""
        width={1810}
        height={515}
        loading="lazy"
        className="block w-full [mask-image:linear-gradient(to_bottom,transparent,black_96px,black_70%,transparent)] md:absolute md:left-1/2 md:top-0 md:w-[calc(var(--u)*100)] md:max-w-none md:-translate-x-1/2 md:[mask-composite:intersect] md:[mask-image:linear-gradient(to_bottom,transparent,black_96px,black_70%,transparent),linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(196,96,28,0.45),transparent_70%)]"
        aria-hidden
      />

      <div className="relative px-5 pb-16 pt-6 text-center md:absolute md:inset-x-0 md:top-[calc(var(--u)*28.1)] md:px-0 md:pb-0 md:pt-0">
        <h2 className="font-heading text-[34px] font-bold leading-tight tracking-[-0.01em] md:text-[length:calc(var(--u)*4.75)] md:leading-[1.15]">
          Bring better air home.
        </h2>
        <p className="mt-2 text-lg text-white/90 md:mt-[calc(var(--u)*0.1)] md:text-[length:calc(var(--u)*1.7)]">
          Explore kitchen chimneys made for everyday Indian cooking.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4 md:mt-[calc(var(--u)*2.15)] md:gap-[calc(var(--u)*1.8)]">
          <Link
            href="/#featured"
            className="flex items-center justify-center rounded-lg bg-brand px-10 py-3.5 font-heading text-xl font-semibold text-white transition-colors hover:bg-brand-dark md:h-[calc(var(--u)*4.4)] md:w-[calc(var(--u)*20.9)] md:rounded-[calc(var(--u)*0.8)] md:p-0 md:text-[length:calc(var(--u)*1.69)]"
          >
            Shop chimneys
          </Link>
          <Link
            href="/contact"
            data-enquire=""
            className="flex items-center justify-center rounded-lg border-2 border-white/85 px-10 py-3 font-heading text-xl font-medium transition-colors hover:bg-white/10 md:h-[calc(var(--u)*4.4)] md:w-[calc(var(--u)*20.1)] md:rounded-[calc(var(--u)*0.8)] md:border-[length:calc(var(--u)*0.1)] md:p-0 md:text-[length:calc(var(--u)*1.69)]"
          >
            Talk to an expert
          </Link>
        </div>

        <p className="mt-7 font-heading text-base text-white/90 md:mt-[calc(var(--u)*1.6)] md:text-[length:calc(var(--u)*1.4)]">
          Made in India <span className="mx-2 text-brand md:mx-[calc(var(--u)*1.1)]">/</span> Expert support{" "}
          <span className="mx-2 text-brand md:mx-[calc(var(--u)*1.1)]">/</span> Delivery in {serviceStates.length} states
        </p>
      </div>

      <div className="relative h-8 md:absolute md:inset-x-0 md:bottom-0 md:h-[calc(var(--u)*2.5)]">
        <div className="h-px bg-[#E07A26] shadow-[0_0_18px_3px_rgba(224,122,38,0.55)]" />
        <div className="h-full bg-gradient-to-b from-[#20160E] to-[#110D0C]" />
      </div>
    </section>
  )
}
