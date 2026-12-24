import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"
import {
  ArrowRight,
  IndianRupee,
  PackageCheck,
  PackageX,
  Tag,
  TriangleAlert,
  Truck,
  type LucideIcon,
} from "lucide-react"
import Link from "@/components/admin/admin-link"
import PageHeader from "@/components/admin/page-header"
import StatusChip from "@/components/admin/status-chip"
import { requireAdmin } from "@/lib/admin-auth"
import { sections } from "@/lib/admin-sections"
import { listProducts } from "@/lib/catalogue"
import { databaseConfigured } from "@/lib/db"
import { inr } from "@/lib/money"
import { countOrders, listOrders, orderDate, orderNumber, recentSales } from "@/lib/orders"
import { lowStock, outOfStock } from "@/lib/stock"

const row = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 2,
  px: 2.5,
  py: 1.5,
  borderTop: 1,
  borderColor: "divider",
  color: "inherit",
  textDecoration: "none",
  "&:hover": { bgcolor: "action.hover" },
}

export default async function DashboardPage() {
  await requireAdmin()
  if (!databaseConfigured()) return null
  const [counts, sales, orders, chimneys, parts] = await Promise.all([
    countOrders(),
    recentSales(),
    listOrders(undefined, 5),
    listProducts("chimney", { withHidden: true }),
    listProducts("part", { withHidden: true }),
  ])
  const products = [...chimneys, ...parts]
  const running = products.filter((p) => outOfStock(p) || lowStock(p)).sort((a, b) => a.stock! - b.stock!)
  const unpriced = parts.filter((p) => p.price === null).length

  const cards: { label: string; value: string | number; note: string; icon: LucideIcon; href: string }[] = [
    {
      label: "New orders",
      value: counts.new ?? 0,
      note: "Call to confirm",
      icon: PackageCheck,
      href: "/admin/orders?status=new",
    },
    {
      label: "To ship",
      value: counts.confirmed ?? 0,
      note: "Confirmed orders",
      icon: Truck,
      href: "/admin/orders?status=confirmed",
    },
    {
      label: "Orders value",
      value: inr(sales.total),
      note: `${sales.orders} ${sales.orders === 1 ? "order" : "orders"}, last 30 days`,
      icon: IndianRupee,
      href: "/admin/orders",
    },
    {
      label: "Parts without price",
      value: unpriced,
      note: "Cannot be ordered yet",
      icon: Tag,
      href: "/admin/parts?show=unpriced",
    },
  ]

  return (
    <>
      <PageHeader title="Dashboard" text="What needs your attention today" />
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" } }}>
        {cards.map(({ label, value, note, icon: Icon, href }) => (
          <Paper
            key={label}
            component={Link}
            href={href}
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 2.5 },
              color: "inherit",
              textDecoration: "none",
              "&:hover": { borderColor: "primary.main" },
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>{label}</Typography>
              <Box component="span" sx={{ color: "primary.main" }}>
                <Icon size={22} aria-hidden />
              </Box>
            </Box>
            <Typography variant="h5" component="p" sx={{ my: 0.5 }}>
              {value}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {note}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Box sx={{ mt: 3, display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { lg: "1fr 1fr" } }}>
        <Paper component="section" variant="outlined" sx={{ overflow: "hidden" }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2.5, py: 1.5 }}>
            <Typography variant="h6" component="h2">
              Latest orders
            </Typography>
            <Button component={Link} href="/admin/orders" size="small" endIcon={<ArrowRight size={16} />}>
              All orders
            </Button>
          </Box>
          {orders.length === 0 && (
            <Typography color="textSecondary" sx={{ px: 2.5, pb: 2.5 }}>
              No orders yet. They show up here as soon as a customer orders.
            </Typography>
          )}
          {orders.map((o) => (
            <Box key={o.id} component={Link} href={`/admin/orders/${o.id}`} sx={row}>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 600 }} noWrap>
                  {o.name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {orderNumber(o.id)}, {orderDate(o)}
                </Typography>
              </Box>
              <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                <Typography sx={{ fontWeight: 600 }}>{inr(o.total)}</Typography>
                <StatusChip status={o.status} />
              </Box>
            </Box>
          ))}
        </Paper>

        <Paper component="section" variant="outlined" sx={{ overflow: "hidden" }}>
          <Typography variant="h6" component="h2" sx={{ px: 2.5, py: 1.75 }}>
            Stock running out
          </Typography>
          {running.length === 0 && (
            <Typography color="textSecondary" sx={{ px: 2.5, pb: 2.5 }}>
              Nothing is low. Only products with a stock count are checked.
            </Typography>
          )}
          {running.slice(0, 8).map((p) => {
            const { path } = Object.values(sections).find((s) => s.kind === p.kind)!
            const Icon = outOfStock(p) ? PackageX : TriangleAlert
            return (
              <Box key={p.id} component={Link} href={`${path}/${p.id}`} sx={row}>
                <Typography sx={{ minWidth: 0 }}>{p.name}</Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    flexShrink: 0,
                    fontWeight: 600,
                    color: outOfStock(p) ? "error.main" : "warning.dark",
                  }}
                >
                  <Icon size={18} aria-hidden />
                  {outOfStock(p) ? "Out of stock" : `${p.stock} left`}
                </Box>
              </Box>
            )
          })}
          {running.length > 8 && (
            <Typography color="textSecondary" sx={{ px: 2.5, py: 1.5, borderTop: 1, borderColor: "divider" }}>
              And {running.length - 8} more
            </Typography>
          )}
        </Paper>
      </Box>
    </>
  )
}
