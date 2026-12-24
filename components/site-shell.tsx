import { Suspense, type ReactNode } from "react"
import { connection } from "next/server"
import EnquiryDialog from "@/components/enquiry-dialog"
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import PageFade from "@/components/page-fade"
import PageLoader from "@/components/page-loader"
import { listProducts } from "@/lib/catalogue"

// Header, footer and enquiry popup around every public page (not the admin panel).
export default async function SiteShell({ children }: { children: ReactNode }) {
  // Render per request, so products saved in the admin panel show at once.
  await connection()
  const chimneys = await listProducts("chimney")
  return (
    <>
      <Suspense>
        <PageLoader />
      </Suspense>
      <Navbar />
      <PageFade>{children}</PageFade>
      <Footer />
      <EnquiryDialog chimneys={chimneys.map((c) => `${c.name} (${c.category})`)} />
    </>
  )
}
