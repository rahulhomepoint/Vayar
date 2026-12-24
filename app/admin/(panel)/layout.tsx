import type { ReactNode } from "react"
import Alert from "@mui/material/Alert"
import AlertTitle from "@mui/material/AlertTitle"
import AdminFrame from "@/components/admin/admin-frame"
import { requireAdmin } from "@/lib/admin-auth"
import { databaseConfigured } from "@/lib/db"
import { countOrders } from "@/lib/orders"

// No loading.tsx in this folder: with one, the page sometimes stayed on the old data after
// a save or a show/hide click (Next.js 15.5). AdminLoader shows that a page is loading.
export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin()
  const newOrders = databaseConfigured() ? ((await countOrders()).new ?? 0) : 0
  return (
    <AdminFrame newOrders={newOrders}>
      {databaseConfigured() ? (
        children
      ) : (
        <Alert severity="warning">
          <AlertTitle>Database not connected</AlertTitle>
          Run <code>npm run db:setup</code> in the project folder, then reload this page.
        </Alert>
      )}
    </AdminFrame>
  )
}
