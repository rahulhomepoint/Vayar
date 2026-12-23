// Soft, smoky fade across the seam between two sections.
//
// The strip is taller than the gap it leaves: negative margins make its top and
// bottom sixth overlap the sections around it, and only those overlapping ends fade
// to transparent. Everything between is opaque, so nothing behind the page shows
// through. The colour eases in and out (smoothstep), and blurred patches of the
// upper colour give the edge an uneven, hazy look instead of a straight band.

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))

function mix(from: string, to: string, t: number) {
  const a = hex(from)
  const b = hex(to)
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(" ")})`
}

// Overlap with each neighbouring section, as a share of the strip's height.
// Must match the classes below: 24px of 144px, 48px of 288px.
const EDGE = 100 / 6
const STEPS = 12

// Ellipses of the upper colour around the middle, spread past both sides so the
// blur never thins out at the page edges: [x%, y%, width%, height%].
const haze = [
  [-6, 50, 26, 20],
  [12, 56, 24, 18],
  [30, 49, 26, 20],
  [50, 56, 24, 18],
  [70, 49, 26, 20],
  [88, 56, 24, 18],
  [106, 50, 26, 20],
]

export default function SectionBlend({ from, to }: { from: string; to: string }) {
  const stops = Array.from({ length: STEPS + 1 }, (_, i) => {
    const x = i / STEPS
    const t = x * x * (3 - 2 * x)
    return `${mix(from, to, t)} ${(EDGE + x * (100 - 2 * EDGE)).toFixed(2)}%`
  })

  return (
    <div aria-hidden className="pointer-events-none relative z-10 -my-6 h-36 overflow-hidden md:-my-12 md:h-72">
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(to bottom, ${from}00 0%, ${stops.join(", ")}, ${to}00 100%)` }}
      />
      <div
        className="absolute inset-y-0 -inset-x-16 opacity-50 blur-2xl"
        style={{
          // The blur spreads past the strip; fade it out before the strip's ends cut it into a line.
          maskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 60%, transparent)",
          background: haze
            .map(([x, y, w, h]) => `radial-gradient(${w}% ${h}% at ${x}% ${y}%, ${from}, ${from}00)`)
            .join(", "),
        }}
      />
    </div>
  )
}
