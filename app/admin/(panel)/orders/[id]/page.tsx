import { notFound } from "next/navigation"
import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import MuiLink from "@mui/material/Link"
import Paper from "@mui/material/Paper"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Typography from "@mui/material/Typography"
import { ArrowLeft, Package, Phone } from "lucide-react"
import Link from "@/components/admin/admin-link"
import OrderStatusSelect from "@/components/admin/order-status"
import PageHeader from "@/components/admin/page-header"
import { requireAdmin } from "@/lib/admin-auth"
import { databaseConfigured } from "@/lib/db"
import { inr } from "@/lib/money"
import { getOrder, orderDate, orderNumber } from "@/lib/orders"

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  if (!databaseConfigured()) return null
  const found = await getOrder(Number((await params).id) || 0)
  if (!found) notFound()
  const { order, items } = found

  return (
    <>
      <Button component={Link} href="/admin/orders" size="small" startIcon={<ArrowLeft size={16} />} sx={{ mb: 1 }}>
        Orders
      </Button>
      <PageHeader title={`Order ${orderNumber(order.id)}`} text={`${orderDate(order)}, cash on delivery`}>
        <OrderStatusSelect id={order.id} status={order.status} />
      </PageHeader>
      <Box sx={{ display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { md: "1fr 320px" } }}>
        <Paper variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 64 }}>S.No.</TableCell>
                <TableCell>Product</TableCell>
                <TableCell align="right">Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((i, n) => (
                <TableRow key={i.productId}>
                  <TableCell sx={{ color: "text.secondary" }}>#{n + 1}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar
                        src={i.image ?? undefined}
                        alt=""
                        variant="rounded"
                        slotProps={{ img: { style: { objectFit: "contain" } } }}
                        sx={{ width: 56, height: 56, bgcolor: "transparent", color: "text.secondary" }}
                      >
                        <Package size={28} aria-hidden />
                      </Avatar>
                      <Box>
                        {i.name}
                        <Typography variant="body2" color="textSecondary">
                          {inr(i.price)} × {i.quantity}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell align="right">{inr(i.price * i.quantity)}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={2} sx={{ fontWeight: 700, border: 0 }}>
                  Total
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, border: 0 }}>
                  {inr(order.total)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
        <Paper variant="outlined" sx={{ p: 2.5, overflowWrap: "anywhere" }}>
          <Typography variant="h6" component="h2">
            {order.name}
          </Typography>
          <Button href={`tel:+91${order.mobile}`} variant="outlined" startIcon={<Phone size={18} />} sx={{ my: 1 }}>
            {order.mobile}
          </Button>
          {order.email && (
            <Typography>
              <MuiLink href={`mailto:${order.email}`}>{order.email}</MuiLink>
            </Typography>
          )}
          <Typography sx={{ mt: 1.5, whiteSpace: "pre-line" }}>
            {order.address}
            {"\n"}
            {order.city}, {order.state} {order.pincode}
          </Typography>
          {order.note && (
            <Typography sx={{ mt: 1.5 }}>
              <strong>Note:</strong> {order.note}
            </Typography>
          )}
        </Paper>
      </Box>
    </>
  )
}
