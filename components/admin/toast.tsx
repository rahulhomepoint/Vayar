"use client"

import { useState } from "react"
import Alert from "@mui/material/Alert"
import Snackbar from "@mui/material/Snackbar"

// Short message at the bottom of the screen. Errors stay until closed.
// Give it a new `key` for every new message.
export default function Toast({ message, error = false }: { message: string; error?: boolean }) {
  const [open, setOpen] = useState(true)
  return (
    <Snackbar
      open={open}
      autoHideDuration={error ? null : 4000}
      onClose={(_, reason) => reason !== "clickaway" && setOpen(false)}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity={error ? "error" : "success"} variant="filled" onClose={() => setOpen(false)}>
        {message}
      </Alert>
    </Snackbar>
  )
}
