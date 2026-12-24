"use client"

import { useActionState } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import ListItem from "@mui/material/ListItem"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { ArrowDown, ArrowUp, Plus, Save } from "lucide-react"
import { addCategory, deleteCategory, moveCategory, renameCategory } from "@/app/admin/actions"
import ConfirmButton from "@/components/admin/confirm-button"
import IconAction from "@/components/admin/icon-action"
import type { Category, Kind } from "@/lib/catalogue"

export function AddCategory({ kind }: { kind: Kind }) {
  const [state, action, pending] = useActionState(addCategory, null)
  return (
    <Box component="form" action={action} sx={{ p: 2 }}>
      <input type="hidden" name="kind" value={kind} />
      <Box sx={{ display: "flex", gap: 1 }}>
        <TextField
          label="New category"
          name="name"
          size="small"
          required
          fullWidth
          slotProps={{ htmlInput: { maxLength: 60 } }}
        />
        <Button type="submit" variant="contained" startIcon={<Plus size={18} />} loading={pending}>
          Add
        </Button>
      </Box>
      {state && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {state.error}
        </Alert>
      )}
    </Box>
  )
}

export function CategoryRow({ category, first, last }: { category: Category; first: boolean; last: boolean }) {
  const { id, kind, name, products } = category
  const [renamed, rename, renaming] = useActionState(renameCategory, null)
  const [deleted, remove] = useActionState(deleteCategory, null)
  const error = renamed ?? deleted
  const fields = (
    <>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
    </>
  )
  return (
    <ListItem divider sx={{ display: "block", py: 1.5 }}>
      <Box component="form" action={rename} sx={{ display: "flex", gap: 1 }}>
        {fields}
        <TextField
          name="name"
          size="small"
          defaultValue={name}
          required
          fullWidth
          slotProps={{ htmlInput: { maxLength: 60, "aria-label": `Name of ${name}` } }}
        />
        <IconAction tip="Save name" label={`Save name of ${name}`} color="primary" loading={renaming} submit>
          <Save size={19} />
        </IconAction>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
        <Typography variant="body2" color="textSecondary" sx={{ flex: 1 }}>
          {products} {products === 1 ? "product" : "products"}
        </Typography>
        {/* One form per direction: React drops a submit button's own name and value here. */}
        <form action={moveCategory}>
          {fields}
          <input type="hidden" name="direction" value="up" />
          <IconAction tip="Move up" label={`Move ${name} up`} disabled={first} submit>
            <ArrowUp size={19} />
          </IconAction>
        </form>
        <form action={moveCategory}>
          {fields}
          <input type="hidden" name="direction" value="down" />
          <IconAction tip="Move down" label={`Move ${name} down`} disabled={last} submit>
            <ArrowDown size={19} />
          </IconAction>
        </form>
        <form action={remove}>
          {fields}
          <ConfirmButton title="Delete category?" message={`"${name}" will be removed.`} label={`Delete ${name}`} />
        </form>
      </Box>
      {error && <Alert severity="error">{error.error}</Alert>}
    </ListItem>
  )
}
