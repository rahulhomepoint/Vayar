import type { Metadata } from "next"
import type { Product } from "@/lib/catalogue"
import { address, email, phoneText } from "@/lib/contact"
import { inr } from "@/lib/money"
import { productPath } from "@/lib/product-path"
import { serviceStates, serviceStatesText } from "@/lib/service-area"
import { outOfStock } from "@/lib/stock"

// What search engines and link previews (WhatsApp, Facebook) read.

// The live address. Search engines are sent here even when the site is opened under another one.
export const siteUrl = "https://vayar.in"
export const siteName = "Vayar.in"

const absolute = (path: string) => new URL(path, siteUrl).href
const shareImage = {
  url: "/images/share.jpg",
  width: 1200,
  height: 630,
  alt: "Vayar.in kitchen chimneys and spare parts",
}

type Page = {
  title: string
  description: string
  path: string
  image?: { url: string; alt: string }
  // Use the title as it is, without "| Vayar.in" after it.
  wholeTitle?: boolean
}

export function pageMetadata({ title, description, path, image, wholeTitle }: Page): Metadata {
  return {
    title: wholeTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_IN",
      title,
      description,
      url: path,
      images: [image ?? shareImage],
    },
    twitter: { card: image ? "summary" : "summary_large_image", title, description, images: [image ?? shareImage] },
  }
}

export function productMetadata(product: Product): Metadata {
  const { name, category, kind, body, price } = product
  const what = kind === "chimney" ? `${name}, ${category} kitchen chimney` : `${name}, spare part for kitchen chimneys`
  return pageMetadata({
    title: kind === "chimney" ? `${name} Kitchen Chimney` : `${name} - Chimney Spare Part`,
    description: [
      `${what}${price === null ? "" : ` at ${inr(price)}`}.`,
      body.length <= 90 && body,
      `Cash on delivery in ${serviceStatesText}.`,
    ]
      .filter(Boolean)
      .join(" "),
    path: productPath(product),
    image: { url: product.image, alt: name },
  })
}

export const storeData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${siteUrl}/#store`,
      name: siteName,
      url: siteUrl,
      logo: absolute("/images/logo.png"),
      image: absolute(shareImage.url),
      description: "Kitchen chimneys, chimney spare parts, pipe systems and custom fabrication.",
      telephone: phoneText,
      email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        postalCode: address.match(/\d{6}/)?.[0],
        addressCountry: "IN",
      },
      areaServed: serviceStates.map((name) => ({ "@type": "State", name })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#store` },
    },
  ],
}

export const breadcrumbData = (...trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
})

// Google rejects a product without a price, so there is none for "Price on request".
export function productData(product: Product) {
  if (product.price === null) return null
  const url = absolute(productPath(product))
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: absolute(product.image),
    description: product.body || `${product.name}, ${product.category}`,
    category: product.category,
    sku: String(product.id),
    url,
    offers: {
      "@type": "Offer",
      url,
      price: product.price,
      priceCurrency: "INR",
      availability: `https://schema.org/${outOfStock(product) ? "OutOfStock" : "InStock"}`,
      seller: { "@id": `${siteUrl}/#store` },
    },
  }
}
