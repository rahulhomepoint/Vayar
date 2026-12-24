"use client"

import Link from "next/link"
import { setQuantity, useCart } from "@/lib/cart"
import type { Product } from "@/lib/catalogue"
import { outOfStock } from "@/lib/stock"

const base = "rounded-lg text-center font-semibold transition-colors"

// Becomes a link to the cart once the product is in it. Nothing for products without a price.
export default function AddToCart({ product, className = "" }: { product: Product; className?: string }) {
  const inCart = Boolean(useCart()[product.id])
  if (product.price === null) return null
  if (outOfStock(product)) return <span className={`${base} border border-current opacity-60 ${className}`}>Out of stock</span>
  if (inCart) {
    return (
      <Link href="/cart" className={`${base} border border-brand text-brand hover:bg-brand hover:text-white ${className}`}>
        View cart
      </Link>
    )
  }
  return (
    <button
      type="button"
      aria-label={`Add ${product.name} to cart`}
      onClick={() => setQuantity(product.id, 1)}
      className={`${base} border border-brand bg-brand text-white hover:bg-brand-dark ${className}`}
    >
      Add to cart
    </button>
  )
}
