import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CircleCheck, Package } from "lucide-react"
import ShopPage from "@/components/shop/shop-page"
import { databaseConfigured } from "@/lib/db"
import { inr } from "@/lib/money"
import { orderStatuses } from "@/lib/order-status"
import { getOrderByToken, orderDate, orderNumber } from "@/lib/orders"

export const metadata: Metadata = { title: "Your order | Vayar.in", robots: { index: false }, referrer: "no-referrer" }

// Anyone with this private link can open it, so it leaves out the address and full number.
export default async function OrderPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const found = databaseConfigured() && /^[0-9a-f]{32}$/.test(token) ? await getOrderByToken(token) : undefined
  if (!found) notFound()
  const { order, items } = found
  const isNew = order.status === "new"

  return (
    <ShopPage title={isNew ? "Thank you for your order" : `Order ${orderNumber(order.id)}`}>
      <div className="max-w-[640px] rounded-xl border border-ink/10 bg-white p-5 sm:p-7">
        {isNew && (
          <p className="mb-5 flex items-start gap-3 text-[17px]">
            <CircleCheck className="mt-0.5 h-6 w-6 shrink-0 text-green-700" aria-hidden />
            We will call you on the number ending {order.mobile.slice(-4)} to confirm it.
          </p>
        )}
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
          <dt className="text-ink/65">Order number</dt>
          <dd className="font-semibold">{orderNumber(order.id)}</dd>
          <dt className="text-ink/65">Placed</dt>
          <dd>{orderDate(order)}</dd>
          <dt className="text-ink/65">Status</dt>
          <dd className="font-semibold">{orderStatuses[order.status]}</dd>
          <dt className="text-ink/65">Payment</dt>
          <dd>Cash on delivery</dd>
        </dl>
        <ol className="mt-5 space-y-3 border-y border-ink/10 py-4">
          {items.map((i, n) => (
            <li key={i.productId} className="flex items-center gap-3">
              <span className="w-7 shrink-0 text-sm text-ink/65">#{n + 1}</span>
              {i.image ? (
                <img src={i.image} alt="" className="h-14 w-14 shrink-0 object-contain" />
              ) : (
                <Package className="h-14 w-14 shrink-0 p-3 text-ink/40" aria-hidden />
              )}
              <span className="min-w-0 flex-1">
                {i.name} × {i.quantity}
              </span>
              <span className="shrink-0 font-semibold">{inr(i.price * i.quantity)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex justify-between font-heading text-xl font-bold">
          <span>Total</span> <span>{inr(order.total)}</span>
        </p>
        <p className="mt-4 text-sm text-ink/70">Save this page to check your order status later.</p>
      </div>
    </ShopPage>
  )
}
