import type { Metadata } from "next"
import Link from "next/link"
import { notFound, permanentRedirect } from "next/navigation"
import { cache } from "react"
import JsonLd from "@/components/json-ld"
import AddToCart from "@/components/shop/add-to-cart"
import BuyNow from "@/components/shop/buy-now"
import Price from "@/components/shop/price"
import { getProduct } from "@/lib/catalogue"
import { productPath } from "@/lib/product-path"
import { breadcrumbData, productData, productMetadata } from "@/lib/seo"
import { serviceStatesText } from "@/lib/service-area"
import { outOfStock } from "@/lib/stock"

type Props = { params: Promise<{ id: string }> }

// `id` is the product's number, then usually its name: see productPath.
const find = cache(async (id: string) => {
  const number = /^(\d{1,9})(-|$)/.exec(id)?.[1]
  return number ? getProduct(Number(number)) : undefined
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await find((await params).id)
  return product ? productMetadata(product) : {}
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await find(id)
  if (!product) notFound()
  const path = productPath(product)
  if (path !== `/product/${id}`) permanentRedirect(path)
  const isChimney = product.kind === "chimney"
  const list = isChimney ? { href: "/#featured", label: "Kitchen chimneys" } : { href: "/parts", label: "Spare parts" }
  const button = "min-w-40 rounded-lg px-6 py-3"

  return (
    <main className="bg-[#F4F2EE] px-5 py-8 text-ink sm:px-8 sm:py-12">
      <JsonLd data={productData(product)} />
      <JsonLd
        data={breadcrumbData(...(isChimney ? [] : [{ name: list.label, path: list.href }]), {
          name: product.name,
          path,
        })}
      />
      <div className="mx-auto max-w-[1100px]">
        <nav className="text-sm text-ink/65" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href={list.href} className="hover:text-brand">
            {list.label}
          </Link>
        </nav>
        <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-12">
          <div
            className="aspect-square overflow-hidden rounded-2xl border border-ink/10 bg-white bg-cover bg-bottom p-6"
            style={isChimney ? { backgroundImage: "url(/images/home/product-wall.webp)" } : undefined}
          >
            <img
              src={product.image}
              alt={`${product.name}, ${product.category}`}
              fetchPriority="high"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">{product.category}</p>
            <h1 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">{product.name}</h1>
            <div className="mt-4">
              <Price product={product} className="text-3xl" />
            </div>
            {product.price !== null && <p className="mt-1 text-sm text-ink/65">Inclusive of taxes</p>}
            {product.body && <p className="mt-5 text-[17px] leading-relaxed text-ink/85">{product.body}</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <AddToCart product={product} className={button} />
              {product.price !== null && !outOfStock(product) && (
                <BuyNow id={product.id} className={`${button} bg-ink font-semibold text-white hover:bg-ink-soft`} />
              )}
              <Link
                href="/contact"
                data-enquire={isChimney ? product.name : "Spare parts"}
                className={`${button} border border-ink/30 text-center font-semibold hover:border-brand hover:text-brand`}
              >
                {product.price === null ? "Ask for price" : "Enquire"}
              </Link>
            </div>
            <ul className="mt-8 list-disc space-y-1.5 border-t border-ink/10 pl-5 pt-5 text-[15px] text-ink/80">
              <li>Cash on delivery</li>
              <li>Delivery in {serviceStatesText}</li>
              <li>
                <Link href="/refund-policy" className="underline hover:text-brand">
                  Returns &amp; refunds
                </Link>{" "}
                and{" "}
                <Link href="/warranty" className="underline hover:text-brand">
                  warranty
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
