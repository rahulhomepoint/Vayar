"use client"

import { useState, type FormEvent } from "react"
import { CircleCheck } from "lucide-react"

const fieldClass =
  "mt-2 w-full rounded-lg border border-[#C9C2BA] bg-[#FBF7F2] px-4 py-3 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"

export default function QuoteForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // No quote backend exists yet: confirm locally until one is wired up.
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <section
      id="quote"
      className="relative scroll-mt-20 overflow-hidden bg-[#EF5112] bg-cover bg-center text-white"
      style={{ backgroundImage: "url(/images/home/cta-bg.webp)" }}
    >
      <div className="relative mx-auto grid max-w-[1280px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_512px] lg:py-10 lg:pr-9">
        <div className="relative lg:min-h-[640px] lg:pl-24">
          <h2 className="font-heading text-5xl font-bold leading-[0.95] sm:text-[88px]">
            Need the
            <br />
            right fit?
          </h2>
          <p className="mt-6 max-w-md font-heading text-xl leading-snug sm:text-[26px]">
            Tell us your kitchen size, cooking style and preferred chimney width.
          </p>
          <img
            src="/images/home/chimney-evox.webp"
            alt=""
            className="pointer-events-none mt-10 w-full max-w-lg drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)] lg:absolute lg:-bottom-6 lg:-left-28 lg:mt-0 lg:w-[680px] lg:max-w-none"
          />
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative self-start rounded-3xl bg-[#F9F2EA] p-6 text-ink shadow-2xl sm:p-12"
        >
          <label className="block text-lg font-semibold">
            Name
            <input name="name" required autoComplete="name" className={fieldClass} />
          </label>
          <label className="mt-5 block text-lg font-semibold">
            Work email
            <input name="email" type="email" required autoComplete="email" className={fieldClass} />
          </label>
          <label className="mt-5 block text-lg font-semibold">
            Kitchen size
            <select name="kitchenSize" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select kitchen size
              </option>
              <option>Compact (under 80 sq ft)</option>
              <option>Medium (80–150 sq ft)</option>
              <option>Large (over 150 sq ft)</option>
              <option>Commercial / industrial</option>
            </select>
          </label>
          <label className="mt-5 block text-lg font-semibold">
            What do you need?
            <textarea name="message" rows={3} className={fieldClass} />
          </label>

          <button
            type="submit"
            className="mt-7 w-full rounded-lg bg-brand py-3.5 font-heading text-2xl font-bold text-white transition-colors hover:bg-brand-dark"
          >
            Request a quote
          </button>

          <p className="mt-6 flex gap-3 text-lg leading-snug" role="status">
            <CircleCheck className="mt-0.5 h-7 w-7 shrink-0" strokeWidth={1.75} />
            {sent
              ? "Thanks! A Vayar specialist will be in touch shortly."
              : "A Vayar specialist will reply with a clear recommendation."}
          </p>
        </form>
      </div>
    </section>
  )
}
