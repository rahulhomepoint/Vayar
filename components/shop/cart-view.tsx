"use client"

import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { lineProblem, MAX_QUANTITY, setQuantity, useCartLines } from "@/lib/cart"
import { inr } from "@/lib/money"

const step = "flex h-9 w-9 items-center justify-center hover:text-brand disabled:opacity-30"

export function EmptyCart() {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-8 text-center">
      <p className="text-lg">Your cart is empty.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link
          href="/#featured"
          className="rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
        >
          See chimneys
        </Link>
        <Link
          href="/parts"
          className="rounded-lg border border-ink/25 px-5 py-2.5 font-semibold hover:border-brand hover:text-brand"
        >
          See spare parts
        </Link>
      </div>
    </div>
  )
}

export const loadError = "Could not load your cart. Check your internet and reload the page."

export default function CartView() {
  const { lines, total, blocked, failed } = useCartLines()
  if (failed) return <p role="alert">{loadError}</p>
  if (!lines) return <p>Loading your cart…</p>
  if (lines.length === 0) return <EmptyCart />

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <ul className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-white">
        {lines.map((line) => {
          const { product: p, quantity } = line
          const problem = lineProblem(line)
          return (
            <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
              <Link href={`/product/${p.id}`}>
                <img src={p.image} alt="" className="h-20 w-20 object-contain" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${p.id}`} className="font-heading font-semibold hover:text-brand">
                  {p.name}
                </Link>
                <p className="text-sm text-ink/70">{p.price === null ? "Price on request" : `${inr(p.price)} each`}</p>
                {problem && <p className="text-sm font-semibold text-red-700">{problem}</p>}
              </div>
              <div className="ml-auto flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-ink/20">
                  <button
                    className={step}
                    aria-label={`One less ${p.name}`}
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(p.id, quantity - 1)}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-7 text-center font-semibold" aria-label={`Quantity of ${p.name}`}>
                    {quantity}
                  </span>
                  <button
                    className={step}
                    aria-label={`One more ${p.name}`}
                    disabled={quantity >= Math.min(MAX_QUANTITY, p.stock ?? MAX_QUANTITY)}
                    onClick={() => setQuantity(p.id, quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="w-20 text-right font-semibold">{inr((p.price ?? 0) * quantity)}</span>
                <button
                  aria-label={`Remove ${p.name}`}
                  onClick={() => setQuantity(p.id, 0)}
                  className="text-ink/60 hover:text-red-700"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      <aside className="rounded-xl border border-ink/10 bg-white p-5">
        <p className="flex justify-between font-heading text-xl font-bold">
          <span>Total</span> <span>{inr(total)}</span>
        </p>
        <p className="mt-2 text-sm text-ink/70">Any delivery charge is confirmed with you on a call before dispatch.</p>
        {blocked ? (
          <p className="mt-5 rounded-lg bg-ink/10 py-3 text-center font-semibold text-ink/60">Checkout</p>
        ) : (
          <Link
            href="/checkout"
            className="mt-5 block rounded-lg bg-brand py-3 text-center font-heading font-bold text-white hover:bg-brand-dark"
          >
            Checkout
          </Link>
        )}
      </aside>
    </div>
  )
}
