import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import MuiLink from "@mui/material/Link"
import Paper from "@mui/material/Paper"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Typography from "@mui/material/Typography"
import { Eye, Phone } from "lucide-react"
import Link from "@/components/admin/admin-link"
import IconAction from "@/components/admin/icon-action"
import PageHeader from "@/components/admin/page-header"
import StatusChip from "@/components/admin/status-chip"
import { requireAdmin } from "@/lib/admin-auth"
import { databaseConfigured } from "@/lib/db"
import { inr } from "@/lib/money"
import { isOrderStatus, orderStatuses } from "@/lib/order-status"
import { countOrders, listOrders, orderDate, orderNumber } from "@/lib/orders"

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin()
  if (!databaseConfigured()) return null
  const wanted = (await searchParams).status ?? ""
  const status = isOrderStatus(wanted) ? wanted : undefined
  const [orders, counts] = await Promise.all([listOrders(status), countOrders()])
  const all = Object.values(counts).reduce((a, b) => a + b, 0)
  const wide = { display: { xs: "none", sm: "table-cell" } }

  return (
    <>
      <PageHeader title="Orders" text="Newest first. Open an order to change its status." />
      <Box component="nav" aria-label="Order status" sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
        <Chip
          component={Link}
          href="/admin/orders"
          clickable
          label={`All (${all})`}
          color={status ? "default" : "primary"}
        />
        {Object.entries(orderStatuses).map(([value, label]) => (
          <Chip
            key={value}
            component={Link}
            href={`/admin/orders?status=${value}`}
            clickable
            label={`${label} (${counts[value as keyof typeof counts] ?? 0})`}
            color={status === value ? "primary" : "default"}
          />
        ))}
      </Box>
      {orders.length === 0 ? (
        <Typography color="textSecondary">No orders here yet.</Typography>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Order</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell sx={wide}>City</TableCell>
                <TableCell align="right">Total</TableCell>
                <TableCell sx={wide}>Status</TableCell>
                <TableCell sx={wide} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id} hover>
                  <TableCell>
                    <MuiLink component={Link} href={`/admin/orders/${o.id}`} sx={{ fontWeight: 600 }}>
                      {orderNumber(o.id)}
                    </MuiLink>
                    <Typography variant="body2" color="textSecondary">
                      {orderDate(o)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {o.name}
                    <Typography variant="body2" color="textSecondary">
                      {o.mobile}
                    </Typography>
                  </TableCell>
                  <TableCell sx={wide}>
                    {o.city}, {o.state}
                  </TableCell>
                  <TableCell align="right">
                    {inr(o.total)}
                    <Box sx={{ display: { sm: "none" }, mt: 0.5 }}>
                      <StatusChip status={o.status} />
                    </Box>
                  </TableCell>
                  <TableCell sx={wide}>
                    <StatusChip status={o.status} />
                  </TableCell>
                  <TableCell sx={{ ...wide, whiteSpace: "nowrap" }} align="right">
                    <IconAction tip="Call" label={`Call ${o.name}`} href={`tel:+91${o.mobile}`}>
                      <Phone size={19} />
                    </IconAction>
                    <IconAction
                      tip="Open"
                      label={`Open order ${orderNumber(o.id)}`}
                      color="primary"
                      href={`/admin/orders/${o.id}`}
                    >
                      <Eye size={19} />
                    </IconAction>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  )
}
