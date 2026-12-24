import type { CSSProperties } from "react"
import { Headset, Star, Truck } from "lucide-react"

// From md up the section keeps the background photo's 1672:941 ratio and sizes
// everything in vw, so the text sits on the photo's blank left side at any width.
export default function Testimonial() {
  return (
    <section
      className="relative overflow-hidden bg-[#F6F1EA] text-ink md:h-[calc(var(--u)*56.28)]"
      style={{ "--u": "min(1vw, 1.6svh)" } as CSSProperties}>
      <div
        className="fade-edges absolute inset-0 hidden bg-[url(/images/home/testimonial-bg.webp)] bg-[length:auto_100%] bg-right bg-no-repeat md:block"
        aria-hidden
      />
      <img
        src="/images/home/testimonial-bg.webp"
        alt=""
        loading="lazy"
        className="fade-edges-top aspect-[4/3] w-full object-cover object-[75%_center] md:hidden"
      />

      <div className="px-5 py-10 md:absolute md:inset-0 md:px-0 md:py-0 md:pl-[calc(var(--u)*4.6)] md:pt-[calc(var(--u)*3.9)]">
        <h2 className="font-sans text-[42px] font-bold leading-[0.98] tracking-[-0.02em] md:text-[length:calc(var(--u)*4.9)]">
          Made for real
          <br />
          kitchens.
        </h2>
        <span
          className="mt-6 block h-1.5 w-16 rounded-full bg-brand md:mt-[calc(var(--u)*1.6)] md:h-[calc(var(--u)*0.4)] md:w-[calc(var(--u)*5.3)]"
          aria-hidden
        />

        <figure className="mt-6 md:mt-[calc(var(--u)*2.4)]">
          <svg
            viewBox="0 0 66 50"
            className="h-10 w-auto text-brand md:h-[calc(var(--u)*2.5)]"
            fill="currentColor"
            aria-hidden
          >
            <path d="M0 50V31C0 14 8 4 25 0l3 7C19 10 14 16 14 23h13v27H0Zm38 0V31C38 14 46 4 63 0l3 7c-9 3-14 9-14 16h13v27H38Z" />
          </svg>
          <blockquote className="mt-2 max-w-[640px] font-heading text-[22px] font-medium leading-[1.4] md:mt-[calc(var(--u)*0.3)] md:max-w-[calc(var(--u)*35.5)] md:text-[length:calc(var(--u)*2.42)] md:leading-[1.28]">
            &ldquo;The chimney looks clean, handles our everyday cooking beautifully, and the Vayar team helped us
            choose the right size.&rdquo;
          </blockquote>
          <div className="mt-4 flex gap-1 text-brand md:mt-[calc(var(--u)*1)] md:gap-[calc(var(--u)*0.35)]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-7 w-7 fill-current stroke-[1.5] md:h-[calc(var(--u)*2.4)] md:w-[calc(var(--u)*2.4)]" />
            ))}
          </div>
          <figcaption className="mt-2 font-heading text-lg md:mt-[calc(var(--u)*1)] md:text-[length:calc(var(--u)*1.65)]">
            <strong className="font-bold">Ananya S.</strong> / Kolkata, West Bengal
          </figcaption>
        </figure>

        <ul className="mt-8 space-y-4 font-heading text-base md:mt-[calc(var(--u)*2.2)] md:space-y-[calc(var(--u)*1)] md:text-[length:calc(var(--u)*1.5)]">
          {[
            { icon: Truck, label: "Fast installation guidance" },
            { icon: Headset, label: "Responsive after-sales support" },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center">
              <Icon className="h-9 w-9 text-brand md:h-[calc(var(--u)*3.3)] md:w-[calc(var(--u)*3.6)]" strokeWidth={1.5} />
              <span className="mx-4 h-9 w-px bg-ink/20 md:mx-[calc(var(--u)*1.5)] md:h-[calc(var(--u)*2.9)]" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
