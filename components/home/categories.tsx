import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function SectionHeading({
  title,
  subtitle,
  className = "",
}: {
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <div className={`border-l-[6px] border-brand pl-5 sm:pl-7 ${className}`}>
      <h2 className="font-sans text-4xl font-bold tracking-tight sm:text-5xl lg:text-[52px] lg:leading-[1.05] xl:text-[60px]">
        {title}
      </h2>
      {subtitle && <p className="mt-2 text-lg sm:text-2xl">{subtitle}</p>}
    </div>
  )
}

// Pipe systems have no shop page yet, so that card opens the enquiry popup.
const cards: { title: string; body: string; cta: string; href: string; image: string; enquire?: string }[] = [
  {
    title: "Kitchen chimneys",
    body: "Powerful, efficient chimneys for smoke-free kitchens.",
    cta: "Shop kitchen chimneys",
    href: "/#featured",
    image: "/images/home/cat-chimney.webp",
  },
  {
    title: "Pipe systems",
    body: "Aluminum and flexible ducting for reliable air movement.",
    cta: "Enquire about pipe systems",
    href: "/contact",
    enquire: "Pipe systems",
    image: "/images/home/cat-pipes.webp",
  },
]

export default function Categories() {
  return (
    <section className="bg-[#F0F0EE] py-12 text-ink sm:py-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeading title="Find the right fit." subtitle="From everyday kitchen air to custom industrial systems." />
      </div>

      <div className="mx-auto mt-12 grid max-w-[1280px] lg:mt-8 gap-3 px-5 sm:px-5 md:grid-cols-2 lg:grid-cols-[46fr_29.5fr_22.5fr]">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            data-enquire={card.enquire}
            className="group flex flex-col bg-[#F4F4F2]"
          >
            <div className="aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[min(356px,30svh)]">
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="h-full w-full object-cover object-[center_15%] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
              <h3 className="font-heading text-3xl font-bold sm:text-[34px] lg:text-[26px] xl:text-[34px]">{card.title}</h3>
              <p className="mt-2 text-[17px] text-ink/80 lg:text-[15px] xl:text-[17px]">{card.body}</p>
              <span className="mt-auto inline-flex items-center gap-3 pt-6 text-lg font-semibold text-brand lg:pt-4 lg:text-base xl:pt-6 xl:text-lg">
                {card.cta} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}

        <Link
          href="/contact"
          data-enquire="Custom fabrication"
          className="group flex min-h-[540px] flex-col bg-[#F55301] bg-[length:auto_62%] lg:min-h-0 lg:bg-[length:auto_46%] lg:bg-[center_48%] bg-center bg-no-repeat p-6 text-white md:col-span-2 lg:col-span-1"
          style={{ backgroundImage: "url(/images/home/cat-fabrication.webp)" }}
        >
          <h3 className="font-heading text-3xl font-bold leading-none sm:text-[36px]">Custom fabrication</h3>
          <div className="flex-1" />
          <p className="text-[17px] leading-snug text-white/95">
            Made-to-spec ducting and ventilation components for your project.
          </p>
          <span className="mt-auto inline-flex items-center gap-3 pt-6 text-lg font-semibold">
            Get a custom quote <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  )
}
