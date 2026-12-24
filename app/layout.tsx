import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import { serviceStatesText } from "@/lib/service-area"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "Vayar.in - Kitchen Chimneys Made in India",
  description:
    `Kitchen chimneys, spare parts, pipe systems and custom fabrication, made in India. Delivery in ${serviceStatesText}.`,
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* Browser extensions such as Grammarly add attributes to <body> before React starts. */}
      <body className={`${inter.variable} ${montserrat.variable} font-sans`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
