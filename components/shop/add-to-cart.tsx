"use client"

import QuantityStepper from "@/components/shop/quantity-stepper"
import { setQuantity, useCart } from "@/lib/cart"
import type { Product } from "@/lib/catalogue"
import { outOfStock } from "@/lib/stock"

const base = "rounded-lg text-center font-semibold transition-colors"

// Becomes a quantity control once the product is in the cart. Nothing for products without a price.
export default function AddToCart({ product, className = "" }: { product: Product; className?: string }) {
  const quantity = useCart()[product.id]
  if (product.price === null) return null
  if (outOfStock(product)) return <span className={`${base} border border-current opacity-60 ${className}`}>Out of stock</span>
  if (quantity) return <QuantityStepper product={product} quantity={quantity} removable className="min-w-28 border-brand" />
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
