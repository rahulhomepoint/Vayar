import type { Product } from "@/lib/catalogue"
import { inr } from "@/lib/money"

export default function Price({ product, className = "" }: { product: Product; className?: string }) {
  const { price, mrp } = product
  if (price === null) return <p className="text-[15px] font-medium opacity-65">Price on request</p>
  return (
    <p className={`font-heading font-bold ${className}`}>
      {inr(price)}{" "}
      {mrp !== null && mrp > price ? (
        <span className="text-[0.62em] font-medium opacity-65">
          MRP <s>{inr(mrp)}</s>
        </span>
      ) : (
        mrp !== null && <span className="text-[0.62em] font-medium opacity-65">MRP</span>
      )}
    </p>
  )
}
