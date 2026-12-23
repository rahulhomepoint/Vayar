import { CookingPot, Headset, Wind } from "lucide-react"
import { serviceStatesText } from "@/lib/service-area"

const features = [
  {
    icon: Wind,
    title: "Powerful extraction",
    body: "High suction performance that quickly clears smoke, steam and strong cooking odours.",
  },
  {
    icon: CookingPot,
    title: "Built for Indian cooking",
    body: "Designed to handle tadka, frying and high-heat, everyday Indian meals.",
  },
  {
    icon: Headset,
    title: "Support that stays close",
    body: `A responsive support team across ${serviceStatesText}.`,
  },
]

const stats = [
  { lead: "20+", rest: " years", accentLead: true },
  { lead: "Made in ", rest: "India", accentLead: false },
  { lead: "Expert ", rest: "support", accentLead: false },
]

export default function WhyVayar() {
  return (
    <section id="about" className="grid scroll-mt-20 bg-ink-soft text-white lg:grid-cols-[51%_49%]">
      <div
        className="fade-edges min-h-[320px] bg-cover bg-center sm:min-h-[480px] lg:min-h-0"
        style={{ backgroundImage: "url(/images/home/feature.jpg)" }}
        role="img"
        aria-label="Close-up of the Vayar Evox curved-glass chimney with its touch display and lights on"
      />

      <div className="px-6 py-12 sm:px-12 lg:px-8 lg:py-8 xl:px-14">
        <h2 className="border-l-[6px] border-brand pl-7 font-heading text-4xl font-bold leading-[1.05] sm:text-[54px] lg:text-[36px] xl:text-[44px]">
          Made for better
          <br />
          kitchens.
        </h2>

        <ul className="mt-10 lg:mt-5">
          {features.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className={`flex items-center gap-6 py-6 sm:gap-10 lg:gap-5 lg:py-3 xl:gap-10 xl:py-4 ${i < features.length - 1 ? "border-b border-white/15" : ""}`}
            >
              <Icon className="h-12 w-12 shrink-0 text-brand sm:ml-4 lg:ml-0 lg:h-10 lg:w-10 xl:ml-4 xl:h-12 xl:w-12" strokeWidth={1.5} />
              <div className="border-l border-white/25 pl-6 sm:pl-8">
                <h3 className="font-heading text-2xl font-bold sm:text-[28px] lg:text-xl xl:text-[28px]">{title}</h3>
                <p className="mt-1 text-[17px] leading-snug text-white/85 lg:text-[15px] xl:text-[17px]">{body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-y-3 lg:mt-5 font-heading text-xl font-semibold lg:text-lg xl:text-[22px]">
          {stats.map((s, i) => (
            <div key={s.rest} className="flex items-center">
              {i > 0 && <span className="mx-4 h-10 w-px bg-white/25" aria-hidden />}
              <span className="whitespace-pre">
                <span className={s.accentLead ? "text-brand" : ""}>{s.lead}</span>
                <span className={s.accentLead ? "font-medium" : "text-brand"}>{s.rest}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
