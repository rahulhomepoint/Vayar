"use client"

import { useRef, useState } from "react"
import Button from "@mui/material/Button"
import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogContent from "@mui/material/DialogContent"
import DialogContentText from "@mui/material/DialogContentText"
import DialogTitle from "@mui/material/DialogTitle"
import { Trash2 } from "lucide-react"
import IconAction from "@/components/admin/icon-action"

// Delete button that asks first, then submits the form it is placed in.
export default function ConfirmButton({ title, message, label }: { title: string; message: string; label: string }) {
  const place = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <span ref={place}>
      <IconAction tip="Delete" label={label} color="error" onClick={() => setOpen(true)}>
        <Trash2 size={19} />
      </IconAction>
      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="confirm-title">
        <DialogTitle id="confirm-title">{title}</DialogTitle>
        <DialogContent>
          <DialogContentText>{message}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            startIcon={<Trash2 size={18} />}
            onClick={() => {
              setOpen(false)
              place.current?.closest("form")?.requestSubmit()
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </span>
  )
}
