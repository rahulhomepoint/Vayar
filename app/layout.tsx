import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import AOSInit from "@/components/aos-init"
import EnquiryDialog from "@/components/enquiry-dialog"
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
      <head>
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${montserrat.variable} font-sans`}>
        <AOSInit />
        <Navbar />
        {children}
        <Footer />
        <EnquiryDialog />
        <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
      </body>
    </html>
  )
}
