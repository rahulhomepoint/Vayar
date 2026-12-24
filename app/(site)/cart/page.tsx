import type { Metadata } from "next"
import CartView from "@/components/shop/cart-view"
import ShopPage from "@/components/shop/shop-page"

export const metadata: Metadata = { title: "Cart | Vayar.in", robots: { index: false } }

export default function CartPage() {
  return (
    <ShopPage title="Your cart">
      <CartView />
    </ShopPage>
  )
}
