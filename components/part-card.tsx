import Link from "next/link"
import AddToCart from "@/components/shop/add-to-cart"
import NumberBadge from "@/components/shop/number-badge"
import Price from "@/components/shop/price"
import { productPath } from "@/lib/product-path"
import type { Product } from "@/lib/catalogue"

// One spare part: photo on white, its category, name and price.
export default function PartCard({
  part,
  number,
  className = "",
  imageClass = "aspect-square",
}: {
  part: Product
  number: number
  className?: string
  imageClass?: string
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-shadow hover:shadow-[0_14px_34px_-18px_rgba(20,21,25,0.45)] ${className}`}
    >
      <NumberBadge number={number} />
      <Link href={productPath(part)} className={`block overflow-hidden bg-white ${imageClass}`}>
        <img
          src={part.image}
          alt={part.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col border-t border-ink/10 px-4 pb-4 pt-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{part.category}</p>
        <h3 className="mt-1 font-heading text-[17px] font-semibold leading-snug text-ink">
          <Link href={productPath(part)} className="hover:text-brand">
            {part.name}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <Price product={part} className="text-lg" />
          <AddToCart product={part} className="px-3 py-2 text-sm" />
        </div>
      </div>
    </article>
  )
}
