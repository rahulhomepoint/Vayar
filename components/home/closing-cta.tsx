import Link from "next/link"

// From md up the section keeps the reference's 2000:1012 ratio and sizes everything
// in vw, so the text always sits below the chimney instead of over it.
export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-[#2A201B] text-[#FFF8EE] md:aspect-[2000/1012]">
      <img
        src="/images/home/closing-bg.webp"
        alt=""
        className="block w-full [mask-image:linear-gradient(to_bottom,transparent,black_96px,black_70%,transparent)] md:absolute md:inset-x-0 md:top-0"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(196,96,28,0.45),transparent_70%)]"
        aria-hidden
      />

      <div className="relative px-5 pb-16 pt-6 text-center md:absolute md:inset-x-0 md:top-[28.1vw] md:px-0 md:pb-0 md:pt-0">
        <h2 className="font-heading text-[34px] font-bold leading-tight tracking-[-0.01em] md:text-[4.75vw] md:leading-[1.15]">
          Bring better air home.
        </h2>
        <p className="mt-2 text-lg text-white/90 md:mt-[0.1vw] md:text-[1.7vw]">
          Explore kitchen chimneys made for everyday Indian cooking.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4 md:mt-[2.15vw] md:gap-[1.8vw]">
          <Link
            href="/#featured"
            className="flex items-center justify-center rounded-lg bg-brand px-10 py-3.5 font-heading text-xl font-semibold text-white transition-colors hover:bg-brand-dark md:h-[4.4vw] md:w-[20.9vw] md:rounded-[0.8vw] md:p-0 md:text-[1.69vw]"
          >
            Shop chimneys
          </Link>
          <Link
            href="/contact"
            data-enquire=""
            className="flex items-center justify-center rounded-lg border-2 border-white/85 px-10 py-3 font-heading text-xl font-medium transition-colors hover:bg-white/10 md:h-[4.4vw] md:w-[20.1vw] md:rounded-[0.8vw] md:border-[0.1vw] md:p-0 md:text-[1.69vw]"
          >
            Talk to an expert
          </Link>
        </div>

        <p className="mt-7 font-heading text-base text-white/90 md:mt-[1.6vw] md:text-[1.4vw]">
          Made in India <span className="mx-2 text-brand md:mx-[1.1vw]">/</span> Expert support{" "}
          <span className="mx-2 text-brand md:mx-[1.1vw]">/</span> Pan-India delivery
        </p>
      </div>

      <div className="relative h-8 md:absolute md:inset-x-0 md:bottom-0 md:h-[2.5vw]">
        <div className="h-px bg-[#E07A26] shadow-[0_0_18px_3px_rgba(224,122,38,0.55)]" />
        <div className="h-full bg-gradient-to-b from-[#20160E] to-[#110D0C]" />
      </div>
    </section>
  )
}
