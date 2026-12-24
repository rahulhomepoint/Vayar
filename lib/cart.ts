"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import type { Product } from "@/lib/catalogue"
import { outOfStock } from "@/lib/stock"

// The cart lives in the customer's browser as product id -> quantity. Names and
// prices are always read from the server, so the cart never shows an old price.

export type Cart = Record<string, number>
export const MAX_QUANTITY = 20

const KEY = "vayar-cart"
const EMPTY: Cart = {}
const listeners = new Set<() => void>()
let raw: string | null = null
let cart = EMPTY

function read(): Cart {
  let stored: string | null = null
  try {
    stored = localStorage.getItem(KEY)
  } catch {
    return cart
  }
  if (stored !== raw) {
    raw = stored
    try {
      const entries = Object.entries(JSON.parse(stored ?? "{}")).filter(
        ([id, n]) => /^\d+$/.test(id) && Number.isInteger(n) && (n as number) > 0 && (n as number) <= MAX_QUANTITY,
      )
      cart = Object.fromEntries(entries) as Cart
    } catch {
      cart = EMPTY
    }
  }
  return cart
}

function write(next: Cart) {
  cart = next
  raw = JSON.stringify(next)
  try {
    localStorage.setItem(KEY, raw)
  } catch {
    // Storage is blocked: the cart still works until the page is closed.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY)

// 0 removes the product.
export function setQuantity(id: number, quantity: number) {
  const next = { ...read() }
  if (quantity > 0) next[id] = Math.min(quantity, MAX_QUANTITY)
  else delete next[id]
  write(next)
}

export const clearCart = () => write({})

export type CartLine = { product: Product; quantity: number }

// Why a line cannot be ordered as it is, or null.
export function lineProblem({ product, quantity }: CartLine) {
  if (product.price === null) return "Cannot be ordered online. Remove it to continue."
  if (outOfStock(product)) return "Out of stock. Remove it to continue."
  if (product.stock !== null && quantity > product.stock)
    return "Not enough available. Lower the quantity to continue."
  return null
}

// The cart with product details. `lines` is null while loading.
export function useCartLines() {
  const items = useCart()
  const ids = Object.keys(items).sort().join(",")
  const [products, setProducts] = useState<Product[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    // Not during hydration, when the cart still looks empty.
    const wanted = Object.keys(read()).sort().join(",")
    if (!wanted) return setProducts([])
    const abort = new AbortController()
    fetch(`/api/cart?ids=${wanted}`, { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((found: Product[]) => {
        setFailed(false)
        setProducts(found)
        // Forget products that were deleted from the shop.
        for (const id of wanted.split(",")) if (!found.some((p) => p.id === Number(id))) setQuantity(Number(id), 0)
      })
      .catch((e) => {
        if (e.name !== "AbortError") setFailed(true)
      })
    return () => abort.abort()
  }, [ids])

  const lines: CartLine[] | null =
    products && products.filter((p) => items[p.id]).map((product) => ({ product, quantity: items[product.id] }))
  const total = (lines ?? []).reduce((sum, l) => sum + (l.product.price ?? 0) * l.quantity, 0)
  const blocked = (lines ?? []).some((l) => lineProblem(l) !== null)
  return { lines, total, blocked, failed }
}
