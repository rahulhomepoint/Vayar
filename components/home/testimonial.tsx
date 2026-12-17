import { Headset, Star, Truck } from "lucide-react"

export default function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-cream text-ink">
      <div
        className="absolute inset-0 hidden bg-cover bg-right md:block"
        style={{ backgroundImage: "url(/images/home/testimonial-bg.webp)" }}
        aria-hidden
      />
      <img
        src="/images/home/testimonial-bg.webp"
        alt=""
        className="aspect-[4/3] w-full object-cover object-[75%_center] md:hidden"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 py-12 sm:px-8 md:min-h-[720px] lg:px-14">
        <div className="max-w-[440px]">
          <h2 className="font-sans text-4xl font-bold leading-[1.05] tracking-tight sm:text-[60px]">
            Made for real kitchens.
          </h2>
          <span className="mt-6 block h-1 w-16 rounded-full bg-brand" aria-hidden />

          <figure className="mt-6">
            <span className="block font-serif text-6xl font-bold leading-none text-brand" aria-hidden>
              &ldquo;
            </span>
            <blockquote className="text-2xl leading-snug sm:text-[30px]">
              &ldquo;The chimney looks clean, handles our everyday cooking beautifully, and the Vayar team helped us
              choose the right size.&rdquo;
            </blockquote>
            <div className="mt-5 flex gap-1 text-brand" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-7 w-7 fill-current" />
              ))}
            </div>
            <figcaption className="mt-2 text-xl">
              <strong className="font-semibold">Ananya S.</strong> / Bengaluru
            </figcaption>
          </figure>

          <ul className="mt-7 space-y-4 text-lg">
            {[
              { icon: Truck, label: "Fast installation guidance" },
              { icon: Headset, label: "Responsive after-sales support" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center">
                <Icon className="h-8 w-8 text-brand" strokeWidth={1.5} />
                <span className="mx-4 h-8 w-px bg-ink/20" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
