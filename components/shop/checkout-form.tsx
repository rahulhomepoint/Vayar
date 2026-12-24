"use client"

import { startTransition, useActionState, useEffect, useRef, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { placeOrder } from "@/app/(site)/checkout/actions"
import { EmptyCart, loadError } from "@/components/shop/cart-view"
import { clearCart, useCartLines } from "@/lib/cart"
import { inr } from "@/lib/money"
import { serviceStates } from "@/lib/service-area"

const input =
  "mt-1.5 w-full rounded-lg border border-ink/25 bg-white px-3.5 py-2.5 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"

function Field({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={`block text-[15px] font-semibold ${className}`}>
      {label}
      {children}
    </label>
  )
}

const newToken = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("")

export default function CheckoutForm() {
  const router = useRouter()
  const { lines, total, blocked, failed } = useCartLines()
  const [state, action, pending] = useActionState(placeOrder, null)
  // One token per visit to this page, so sending the form twice cannot make two orders.
  const token = useRef("")
  const placed = state && "placed" in state ? state.placed : null

  useEffect(() => {
    if (!placed) return
    clearCart()
    router.replace(`/order/${placed}`)
  }, [placed, router])

  if (placed) return <p role="status">Order placed. Opening your confirmation…</p>
  if (failed) return <p role="alert">{loadError}</p>
  if (!lines) return <p>Loading your cart…</p>
  if (lines.length === 0) return <EmptyCart />

  return (
    <form
      className="grid items-start gap-6 lg:grid-cols-[1fr_360px]"
      onSubmit={(e) => {
        // Not `action={action}`: React would clear the fields when the server returns an error.
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        token.current ||= newToken()
        data.set("token", token.current)
        data.set("total", String(total))
        data.set("cart", JSON.stringify(lines.map((l) => [l.product.id, l.quantity])))
        startTransition(() => action(data))
      }}
    >
      <div className="grid gap-4 rounded-xl border border-ink/10 bg-white p-5 sm:grid-cols-2 sm:p-6">
        <h2 className="font-heading text-xl font-bold sm:col-span-2">Delivery details</h2>
        <Field label="Full name">
          <input name="name" required maxLength={100} autoComplete="name" className={input} />
        </Field>
        <Field label="Mobile number">
          <input
            name="mobile"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            pattern="(\+91[ ]?|0)?[6-9][0-9]{9}"
            title="Enter a 10-digit Indian mobile number"
            className={input}
          />
        </Field>
        <Field label="Email (optional)" className="sm:col-span-2">
          <input name="email" type="email" maxLength={150} autoComplete="email" className={input} />
        </Field>
        <Field label="Address (house, street, area)" className="sm:col-span-2">
          <textarea
            name="address"
            required
            rows={2}
            minLength={8}
            maxLength={300}
            autoComplete="street-address"
            className={input}
          />
        </Field>
        <Field label="City or town">
          <input name="city" required maxLength={80} autoComplete="address-level2" className={input} />
        </Field>
        <Field label="PIN code">
          <input
            name="pincode"
            required
            inputMode="numeric"
            pattern="[1-9][0-9]{5}"
            title="Enter a 6-digit PIN code"
            maxLength={6}
            autoComplete="postal-code"
            className={input}
          />
        </Field>
        <Field label="State" className="sm:col-span-2">
          <select name="state" required defaultValue="" autoComplete="address-level1" className={input}>
            <option value="" disabled>
              Choose your state
            </option>
            {serviceStates.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Note for us (optional)" className="sm:col-span-2">
          <textarea name="note" rows={2} maxLength={300} className={input} />
        </Field>
      </div>

      <aside className="rounded-xl border border-ink/10 bg-white p-5">
        <h2 className="font-heading text-xl font-bold">Your order</h2>
        <ul className="mt-3 space-y-2 border-b border-ink/10 pb-4 text-[15px]">
          {lines.map(({ product: p, quantity }) => (
            <li key={p.id} className="flex justify-between gap-4">
              <span>
                {p.name} × {quantity}
              </span>
              <span className="shrink-0 font-semibold">{inr((p.price ?? 0) * quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between font-heading text-xl font-bold">
          <span>Total</span> <span>{inr(total)}</span>
        </p>
        <p className="mt-3 rounded-lg bg-brand/10 px-3.5 py-2.5 text-[15px]">
          <strong>Cash on delivery.</strong> We call to confirm your order and any delivery charge before dispatch.
        </p>
        {blocked && (
          <p role="alert" className="mt-3 text-red-700">
            Something in your cart cannot be ordered right now. Please check your cart.
          </p>
        )}
        {state && "error" in state && (
          <p role="alert" className="mt-3 text-red-700">
            {state.error}
          </p>
        )}
        <button
          disabled={pending || blocked}
          className="mt-4 w-full rounded-lg bg-brand py-3 font-heading font-bold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Placing order…" : "Place order"}
        </button>
      </aside>
    </form>
  )
}
