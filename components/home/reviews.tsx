import { Star } from "lucide-react"

// Placeholder reviews: replace with real customer reviews before launch.
const reviews = [
  {
    quote: "Frying and tadka smoke clears in minutes. The kitchen walls stay clean now, and it is quieter than our old chimney.",
    name: "Rohit M.",
    city: "Patna, Bihar",
    model: "Vayar Evox",
  },
  {
    quote: "The team measured our hob over the phone and suggested the right width. Installation guidance was clear and quick.",
    name: "Priya K.",
    city: "Ranchi, Jharkhand",
    model: "Vayar Zenix",
  },
  {
    quote: "Looks premium in our open kitchen and the push buttons are simple for everyone at home to use.",
    name: "Sandeep & Meera",
    city: "Bhubaneswar, Odisha",
    model: "Vayar Elix",
  },
]

const initials = (name: string) =>
  name
    .split(/\s|&/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-[#F6F1EA] px-5 py-14 text-ink sm:px-8 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="border-l-[6px] border-brand pl-5 sm:pl-7">
            <h2 className="font-sans text-4xl font-bold tracking-tight sm:text-5xl">Loved in Indian homes.</h2>
            <p className="mt-2 text-lg text-ink/75 sm:text-xl">What families say after cooking with Vayar.</p>
          </div>
        </div>

        {/* Phones: swipeable row with the next card peeking in; md and up: three-column grid. */}
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          {reviews.map((r) => (
            <li
              key={r.name}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl sm:w-[60%] md:w-auto border border-ink/10 bg-white/70 p-6 shadow-[0_10px_30px_-18px_rgba(20,21,25,0.35)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex gap-1 text-brand" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 font-heading text-lg leading-relaxed text-ink/90">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/15 font-heading font-bold text-brand"
                  aria-hidden
                >
                  {initials(r.name)}
                </span>
                <div className="leading-tight">
                  <p className="font-heading font-bold">{r.name}</p>
                  <p className="text-sm text-ink/65">
                    {r.city} · {r.model}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
