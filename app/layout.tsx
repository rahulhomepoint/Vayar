import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import { siteName, siteUrl } from "@/lib/seo"
import { serviceStatesText } from "@/lib/service-area"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

// Each page adds its own title, description and share preview (lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Kitchen Chimneys & Spare Parts | Vayar.in", template: "%s | Vayar.in" },
  description: `Kitchen chimneys, spare parts, pipe systems and custom fabrication, made in India. Delivery in ${serviceStatesText}.`,
  applicationName: siteName,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      {/* Browser extensions such as Grammarly add attributes to <body> before React starts. */}
      <body className={`${inter.variable} ${montserrat.variable} font-sans`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
