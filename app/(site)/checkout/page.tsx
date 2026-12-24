import type { Metadata } from "next"
import CheckoutForm from "@/components/shop/checkout-form"
import ShopPage from "@/components/shop/shop-page"

export const metadata: Metadata = { title: "Checkout", robots: { index: false } }

export default function CheckoutPage() {
  return (
    <ShopPage title="Checkout">
      <CheckoutForm />
    </ShopPage>
  )
}
