import type { Metadata } from "next"
import CheckoutForm from "@/components/shop/checkout-form"
import ShopPage from "@/components/shop/shop-page"

export const metadata: Metadata = { title: "Checkout | Vayar.in", robots: { index: false } }

export default function CheckoutPage() {
  return (
    <ShopPage title="Checkout">
      <CheckoutForm />
    </ShopPage>
  )
}
