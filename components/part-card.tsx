import { partImage, type Part } from "@/lib/parts"

// One spare part: photo on white (the photo carries the part's printed label),
// its category and name.
export default function PartCard({
  part,
  className = "",
  imageClass = "aspect-square",
}: {
  part: Part
  className?: string
  imageClass?: string
}) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-shadow hover:shadow-[0_14px_34px_-18px_rgba(20,21,25,0.45)] ${className}`}
    >
      <div className={`overflow-hidden bg-white ${imageClass}`}>
        <img
          src={partImage(part.slug)}
          alt={part.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-ink/10 px-4 pb-4 pt-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{part.category}</p>
        <h3 className="mt-1 font-heading text-[17px] font-semibold leading-snug text-ink">{part.name}</h3>
      </div>
    </article>
  )
}
