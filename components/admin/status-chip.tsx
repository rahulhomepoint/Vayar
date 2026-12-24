import Chip from "@mui/material/Chip"
import { orderStatuses, type OrderStatus } from "@/lib/order-status"

const colors = {
  new: "primary",
  confirmed: "info",
  shipped: "warning",
  delivered: "success",
  cancelled: "default",
} as const

export default function StatusChip({ status }: { status: OrderStatus }) {
  return <Chip size="small" label={orderStatuses[status]} color={colors[status]} />
}
