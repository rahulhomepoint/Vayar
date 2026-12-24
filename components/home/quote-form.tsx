"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { ArrowRight, ChevronDown, CircleCheck, Mail, Ruler, ShieldCheck, TriangleAlert, User, Wind } from "lucide-react"
import SpamTrap from "@/components/spam-trap"
import { useMessageForm } from "@/hooks/use-message-form"

// Below lg the section follows the phone mockup: portrait photo, centred copy, a
// narrower card with icons in the fields and a requirement picker. From lg up it
// keeps the desktop design (copy left, form right, free-text "What do you need?").

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-[#C9C2BA] bg-[#FBF7F2] py-2.5 pl-11 pr-4 text-base font-normal text-ink outline-none transition placeholder:text-ink/55 focus:border-brand focus:ring-2 focus:ring-brand/30 sm:mt-2 sm:py-3 lg:pl-4 lg:placeholder:text-transparent"

function Field({
  label,
  icon,
  children,
  className = "",
}: {
  label: string
  icon: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <label className={`block text-base font-semibold sm:text-lg ${className}`}>
      {label}
      <span className="relative block">
        <span className="pointer-events-none absolute left-3.5 top-1/2 mt-[3px] -translate-y-1/2 text-ink/70 sm:mt-1 lg:hidden">
          {icon}
        </span>
        {children}
      </span>
    </label>
  )
}

const iconClass = "h-5 w-5"
const chevronClass = "pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-5 w-5 -translate-y-1/2 sm:mt-1"

export default function QuoteForm() {
  const { state, sent, error, pending, onSubmit } = useMessageForm("quote")
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (sent) form.current?.reset()
  }, [state, sent])

  return (
    <section id="quote" className="relative scroll-mt-20 overflow-hidden bg-[#EF5112] text-white">
      {/* The gradient repeats the photo's top row, so no line shows where a taller form outgrows the photo. */}
      <div
        className="fade-edges absolute inset-0 lg:hidden"
        style={{ backgroundImage: "url(/images/home/cta-bg-mobile.webp), linear-gradient(to right, #FB890C, #FB730F 25%, #F95B0C 50%, #F64D0B 75%, #EC3109)", backgroundSize: "100% auto, cover", backgroundPosition: "bottom", backgroundRepeat: "no-repeat" }}
        aria-hidden
      />
      <div
        className="fade-edges absolute inset-0 hidden bg-cover bg-[left_30%] lg:block"
        style={{ backgroundImage: "url(/images/home/cta-bg.webp)" }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-[1280px] gap-6 px-5 pb-[46vw] pt-10 text-center max-lg:min-h-[177.7vw] sm:px-8 lg:min-h-[min(56.25vw,90svh)] lg:grid-cols-[1fr_500px] lg:items-center lg:gap-10 lg:py-3 lg:pr-9 lg:text-left">
        <div className="relative self-start lg:pl-24 lg:pt-6">
          <h2 className="font-heading text-[44px] font-bold leading-[0.95] sm:text-[88px]">
            Need the
            <br />
            right fit?
          </h2>
          <p className="mx-auto mt-3 max-w-sm font-heading text-lg leading-snug sm:mt-6 sm:max-w-md sm:text-[26px] lg:mx-0">
            Tell us your kitchen size, cooking style and preferred chimney width.
          </p>
        </div>

        <form
          ref={form}
          onSubmit={onSubmit}
          className="relative mx-auto w-full max-w-[400px] self-start rounded-3xl bg-[#F9F2EA] p-5 text-left text-ink shadow-2xl sm:p-8 lg:max-w-none lg:self-center lg:px-8 lg:py-6"
        >
          <Field label="Name" icon={<User className={iconClass} />}>
            <input name="name" required maxLength={100} autoComplete="name" placeholder="Enter your name" className={fieldClass} />
          </Field>
          <Field label="Work email" icon={<Mail className={iconClass} />} className="mt-4 sm:mt-5 lg:mt-3">
            <input
              name="email"
              type="email"
              required
              maxLength={150}
              autoComplete="email"
              placeholder="Enter your work email"
              className={fieldClass}
            />
          </Field>
          <Field label="Kitchen size" icon={<Ruler className={iconClass} />} className="mt-4 sm:mt-5 lg:mt-3">
            <select name="kitchenSize" required defaultValue="" className={`${fieldClass} appearance-none`}>
              <option value="" disabled>
                Select kitchen size
              </option>
              <option>Compact (under 80 sq ft)</option>
              <option>Medium (80–150 sq ft)</option>
              <option>Large (over 150 sq ft)</option>
              <option>Commercial / industrial</option>
            </select>
            <ChevronDown className={chevronClass} />
          </Field>

          {/* Phones pick a requirement; desktop keeps the free-text box from the design. */}
          <Field label="What do you need?" icon={<Wind className={iconClass} />} className="mt-4 sm:mt-5 lg:hidden">
            <select name="need" defaultValue="" className={`${fieldClass} appearance-none`}>
              <option value="" disabled>
                Select your requirement
              </option>
              <option>New chimney for my kitchen</option>
              <option>Replace my old chimney</option>
              <option>Installation help</option>
              <option>Pipe systems / ducting</option>
              <option>Custom fabrication</option>
            </select>
            <ChevronDown className={chevronClass} />
          </Field>
          <label className="mt-5 hidden text-lg font-semibold lg:mt-3 lg:block">
            What do you need?
            <textarea name="message" rows={2} maxLength={3000} className={`${fieldClass} resize-y`} />
          </label>

          <SpamTrap />
          <button
            type="submit"
            disabled={pending}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#FF7A0F] to-brand py-3.5 font-heading text-xl font-bold text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90 disabled:opacity-60 sm:mt-7 sm:text-2xl lg:mt-5 lg:rounded-lg lg:bg-none lg:bg-brand lg:shadow-none"
          >
            {pending ? "Sending..." : "Request a quote"} <ArrowRight className="h-6 w-6 lg:hidden" />
          </button>

          <p
            className="mt-5 flex items-center justify-center gap-3 text-[15px] leading-snug sm:mt-6 lg:mt-4 sm:text-lg lg:items-start lg:justify-start"
            role="status"
          >
            {error ? (
              <>
                <TriangleAlert className="h-6 w-6 shrink-0 text-red-700" strokeWidth={1.75} aria-hidden />
                <span className="text-base text-red-700">{error}</span>
              </>
            ) : sent ? (
              <>
                <CircleCheck className="h-6 w-6 shrink-0 text-brand lg:mt-0.5 lg:h-7 lg:w-7 lg:text-ink" strokeWidth={1.75} />
                Thanks! A Vayar specialist will be in touch shortly.
              </>
            ) : (
              <>
                <ShieldCheck className="h-7 w-7 shrink-0 text-brand lg:hidden" strokeWidth={1.75} />
                <span className="h-7 w-px bg-ink/25 lg:hidden" aria-hidden />
                <span className="lg:hidden">Quick response from our experts</span>
                <CircleCheck className="mt-0.5 hidden h-7 w-7 shrink-0 lg:block" strokeWidth={1.75} />
                <span className="hidden lg:inline">A Vayar specialist will reply with a clear recommendation.</span>
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
