import type { MetadataRoute } from "next"
import { listProducts } from "@/lib/catalogue"
import { productPath } from "@/lib/product-path"
import { siteUrl } from "@/lib/seo"

// Built on every request, so products added in the admin panel are listed at once.
export const dynamic = "force-dynamic"

const pages = [
  "",
  "/parts",
  "/contact",
  "/shipping-policy",
  "/refund-policy",
  "/warranty",
  "/privacy-policy",
  "/terms",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = (await Promise.all([listProducts("chimney"), listProducts("part")])).flat()
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...products.map((p) => ({ url: `${siteUrl}${productPath(p)}`, images: [new URL(p.image, siteUrl).href] })),
  ]
}
