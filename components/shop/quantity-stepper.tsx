"use client"

import { Minus, Plus, Trash2 } from "lucide-react"
import { MAX_QUANTITY, setQuantity } from "@/lib/cart"
import type { Product } from "@/lib/catalogue"

const step = "flex h-9 w-9 shrink-0 items-center justify-center hover:text-brand disabled:opacity-30"

// Minus, quantity, plus for a product in the cart. With `removable`, minus at 1 becomes
// a bin that takes the product out of the cart.
export default function QuantityStepper({
  product: { id, name, stock },
  quantity,
  removable = false,
  className = "",
}: {
  product: Product
  quantity: number
  removable?: boolean
  className?: string
}) {
  const last = quantity <= 1
  const bin = removable && last
  return (
    <div className={`flex items-center justify-between rounded-lg border ${className}`}>
      <button
        type="button"
        className={step}
        aria-label={bin ? `Remove ${name} from cart` : `One less ${name}`}
        disabled={last && !removable}
        onClick={() => setQuantity(id, quantity - 1)}
      >
        {bin ? <Trash2 className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
      </button>
      <span className="min-w-7 text-center font-semibold tabular-nums" aria-label={`Quantity of ${name}`} aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className={step}
        aria-label={`One more ${name}`}
        disabled={quantity >= Math.min(MAX_QUANTITY, stock ?? MAX_QUANTITY)}
        onClick={() => setQuantity(id, quantity + 1)}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}
