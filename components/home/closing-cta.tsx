import Link from "next/link"

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-[#231C17] text-white">
      <img
        src="/images/home/bottom-cta.jpg"
        alt=""
        className="absolute inset-x-0 top-0 h-[360px] w-full object-cover object-top sm:h-auto"
      />
      <div
        className="absolute inset-x-0 top-0 h-[360px] bg-gradient-to-b from-transparent via-transparent to-[#231C17] sm:h-[28vw] sm:max-h-[360px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-[300px] text-center sm:pt-[min(27vw,350px)]">
        <h2 className="font-heading text-4xl font-bold sm:text-[64px]">Bring better air home.</h2>
        <p className="mt-2 text-lg text-white/90 sm:text-[22px]">
          Explore kitchen chimneys made for everyday Indian cooking.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <Link
            href="/products"
            className="rounded-lg bg-brand px-12 py-3.5 font-heading text-2xl font-semibold transition-colors hover:bg-brand-dark"
          >
            Shop chimneys
          </Link>
          <Link
            href="#quote"
            className="rounded-lg border-2 border-white/80 px-11 py-3 font-heading text-2xl font-medium transition-colors hover:bg-white/10"
          >
            Talk to an expert
          </Link>
        </div>
        <p className="mt-7 text-lg text-white/90 sm:text-xl">
          Made in India <span className="mx-3 text-brand">/</span> Expert support{" "}
          <span className="mx-3 text-brand">/</span> Pan-India delivery
        </p>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-brand to-transparent shadow-[0_0_24px_4px_rgba(245,101,15,0.6)]" />
      <div className="h-8 bg-[#1a1512]" />
    </section>
  )
}
