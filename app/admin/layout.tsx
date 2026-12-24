import type { Metadata } from "next"
import { Suspense, type ReactNode } from "react"
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter"
import AdminLoader from "@/components/admin/admin-loader"
import AdminTheme from "@/components/admin/admin-theme"

export const metadata: Metadata = {
  title: "Admin | Vayar.in",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <AdminTheme>
        <Suspense>
          <AdminLoader />
        </Suspense>
        {children}
      </AdminTheme>
    </AppRouterCacheProvider>
  )
}
