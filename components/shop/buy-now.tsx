"use client"

import Link from "next/link"
import { setQuantity, useCart } from "@/lib/cart"

export default function BuyNow({ id, className = "" }: { id: number; className?: string }) {
  const quantity = useCart()[id]
  return (
    <Link href="/checkout" className={`text-center ${className}`} onClick={() => !quantity && setQuantity(id, 1)}>
      Buy now
    </Link>
  )
}
