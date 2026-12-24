// A card's place in its list: #1, #2, #3... Sits in the corner of a `relative` card.
export default function NumberBadge({ number }: { number: number }) {
  return (
    <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex h-7 min-w-7 items-center justify-center rounded-full bg-ink px-2 text-sm font-bold tabular-nums text-white ring-1 ring-white/40">
      #{number}
    </span>
  )
}
