import type { ReactNode } from "react"

// Plain light page used by the cart, checkout and order pages.
export default function ShopPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-[60vh] bg-[#F4F2EE] px-5 py-10 text-ink sm:px-8 sm:py-14">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="border-l-[6px] border-brand pl-5 font-heading text-3xl font-bold sm:text-4xl">{title}</h1>
        <div className="mt-8">{children}</div>
      </div>
    </main>
  )
}
