"use client"

import { useEffect, useState, type ReactNode } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ChevronDown, CircleCheck, Mail, Phone, ShieldCheck, User, Wind, X } from "lucide-react"
import SpamTrap from "@/components/spam-trap"
import { useMessageForm } from "@/hooks/use-message-form"

// One site-wide "Enquire now" popup. Any link carrying `data-enquire` opens it
// instead of navigating (its href stays as the no-JS fallback); `data-enquire`
// may name a product to preselect, e.g. data-enquire="Vayar Evox".

const otherProducts = ["Pipe systems / ducting", "Spare parts", "Custom fabrication", "Not sure yet"]

function Field({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <label className="mt-4 block text-[15px] font-semibold text-ink first:mt-0">
      {label}
      <span className="relative mt-1.5 flex items-center rounded-xl border border-[#D9D0C6] bg-white/60 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25">
        <span className="pointer-events-none flex h-full items-center pl-4 pr-3 text-ink/70" aria-hidden>
          {icon}
        </span>
        <span className="h-6 w-px bg-[#D9D0C6]" aria-hidden />
        {children}
      </span>
    </label>
  )
}

const inputClass =
  "w-full min-w-0 appearance-none bg-transparent py-3 pl-3.5 pr-4 text-[15px] font-normal text-ink outline-none placeholder:text-ink/55"

// Gets a new key on every opening, so it always starts empty.
function EnquiryForm({ products, initialProduct }: { products: string[]; initialProduct: string }) {
  const { sent, error, pending, onSubmit } = useMessageForm("enquiry")
  const [product, setProduct] = useState(initialProduct)

  if (sent) {
    return (
      <div className="py-10 text-center" role="status">
        <CircleCheck className="mx-auto h-14 w-14 text-brand" strokeWidth={1.5} />
        <p className="mt-4 font-heading text-xl font-bold">Thanks! We&apos;ve got your enquiry.</p>
        <p className="mt-2 text-[15px] text-ink/75">A Vayar specialist will call you shortly.</p>
        <Dialog.Close className="mt-6 rounded-xl bg-brand px-8 py-3 font-heading font-bold text-white hover:bg-brand-dark">
          Done
        </Dialog.Close>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <Field label="Full name" icon={<User className="h-5 w-5" />}>
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Enter your full name"
          className={inputClass}
        />
      </Field>
      <Field label="Mobile number" icon={<Phone className="h-5 w-5" />}>
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="(\+91 ?)?[6-9][0-9]{9}"
          title="Enter a 10-digit Indian mobile number"
          placeholder="Enter your mobile number"
          className={inputClass}
        />
      </Field>
      <Field label="Email address" icon={<Mail className="h-5 w-5" />}>
        <input
          name="email"
          type="email"
          maxLength={150}
          autoComplete="email"
          placeholder="Enter your email address"
          className={inputClass}
        />
      </Field>
      <Field label="Product interest" icon={<Wind className="h-5 w-5" />}>
        <select
          name="product"
          required
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={`${inputClass} pr-10 ${product ? "" : "text-ink/55"}`}
        >
          <option value="" disabled>
            Select a product
          </option>
          {products.map((p) => (
            <option key={p} className="text-ink">
              {p}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 h-5 w-5" aria-hidden />
      </Field>

      <SpamTrap />

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-7 w-full rounded-xl bg-gradient-to-r from-[#FF6A00] to-[#F24E0A] py-3.5 font-heading text-xl font-bold text-white shadow-lg shadow-brand/25 transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send enquiry"}
      </button>

      <p className="mx-auto mt-4 flex max-w-[300px] items-start justify-center gap-2 text-center text-xs leading-snug text-ink/65">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        Your details are safe with us. We&apos;ll use them only to help with your enquiry.
      </p>
    </form>
  )
}

// `chimneys` are labels such as "Vayar Aurix (Disco)".
export default function EnquiryDialog({ chimneys }: { chimneys: string[] }) {
  const products = [...chimneys, ...otherProducts]
  const [open, setOpen] = useState(false)
  const [product, setProduct] = useState("")
  const [openings, setOpenings] = useState(0)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const trigger = (e.target as Element | null)?.closest<HTMLElement>("[data-enquire]")
      if (!trigger) return
      e.preventDefault()
      const wanted = trigger.dataset.enquire ?? ""
      const options = [...chimneys, ...otherProducts]
      setProduct(
        (wanted && (options.find((p) => p.startsWith(`${wanted} (`)) ?? options.find((p) => p.startsWith(wanted)))) ||
          "",
      )
      setOpenings((n) => n + 1)
      setOpen(true)
    }
    // Capture phase: runs before next/link handles the click, and Link skips prevented clicks.
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [chimneys])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#1A0E08]/70 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[60] max-h-[calc(100dvh-2rem)] w-[calc(100%-2.5rem)] max-w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[28px] bg-[#FBF4EC] px-6 pb-6 pt-4 text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:px-8"
          aria-describedby="enquiry-desc"
        >
          <div className="mx-auto h-1.5 w-12 rounded-full bg-brand" aria-hidden />
          <Dialog.Close
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-ink transition-colors hover:bg-brand/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>

          <Dialog.Title className="mt-5 text-center font-heading text-[32px] font-bold leading-tight">
            Enquire now
          </Dialog.Title>
          <p id="enquiry-desc" className="mt-1 text-center text-[15px] text-ink/75">
            Get the right chimney for your kitchen.
          </p>

          <EnquiryForm key={openings} products={products} initialProduct={product} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
