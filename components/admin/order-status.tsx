"use client"

import { startTransition, useActionState } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import MenuItem from "@mui/material/MenuItem"
import TextField from "@mui/material/TextField"
import { setOrderStatus } from "@/app/admin/actions"
import { orderStatuses, type OrderStatus } from "@/lib/order-status"

// Saves as soon as a status is picked.
export default function OrderStatusSelect({ id, status }: { id: number; status: OrderStatus }) {
  const [state, action, pending] = useActionState(setOrderStatus, null)
  return (
    <Box sx={{ maxWidth: 360 }}>
      <TextField
        select
        label="Status"
        size="small"
        helperText={status === "cancelled" ? undefined : "Cancelling puts the stock back."}
        value={status}
        disabled={pending}
        sx={{ width: 180 }}
        onChange={(e) => {
          const data = new FormData()
          data.set("id", String(id))
          data.set("status", e.target.value)
          startTransition(() => action(data))
        }}
      >
        {Object.entries(orderStatuses).map(([value, label]) => (
          <MenuItem key={value} value={value}>
            {label}
          </MenuItem>
        ))}
      </TextField>
      {state && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {state.error}
        </Alert>
      )}
    </Box>
  )
}
