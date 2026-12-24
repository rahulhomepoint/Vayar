"use client"

import { startTransition, useActionState, useEffect, useState, type ReactNode } from "react"
import Link from "next/link"
import Alert from "@mui/material/Alert"
import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import InputAdornment from "@mui/material/InputAdornment"
import MenuItem from "@mui/material/MenuItem"
import Paper from "@mui/material/Paper"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { ImageUp, Save, X } from "lucide-react"
import { saveProduct } from "@/app/admin/actions"
import type { Kind, Product } from "@/lib/catalogue"

const MAX_PHOTO_BYTES = 10 * 1024 * 1024

const rupees = {
  htmlInput: { min: 1, max: 10000000, step: 1 },
  input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> },
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Paper component="section" variant="outlined" sx={{ p: { xs: 2, sm: 3 }, display: "grid", gap: 2.5 }}>
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
      {children}
    </Paper>
  )
}

export default function ProductForm({
  kind,
  product,
  categories,
}: {
  kind: Kind
  product?: Product
  categories: { id: number; name: string }[]
}) {
  const [state, action, pending] = useActionState(saveProduct, null)
  const [preview, setPreview] = useState(product?.image ?? "")
  const [stockWas] = useState(product?.stock ?? "")
  const [tooBig, setTooBig] = useState(false)
  useEffect(() => () => URL.revokeObjectURL(preview), [preview])

  if (categories.length === 0) {
    return (
      <Alert severity="info" sx={{ mt: 3 }}>
        Add a category first, on the <Link href="/admin/categories">Categories page</Link>.
      </Alert>
    )
  }

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        // Not `action={action}`: React would clear the fields when the server returns an error.
        e.preventDefault()
        const data = new FormData(e.currentTarget as HTMLFormElement)
        startTransition(() => action(data))
      }}
      sx={{ display: "grid", gap: 2.5 }}
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={product?.id ?? ""} />
      {/* What this page showed when it opened, so a sale made since then is not overwritten. */}
      <input type="hidden" name="stockWas" value={stockWas} />

      <Section title="Details">
        <TextField
          label="Name"
          name="name"
          required
          defaultValue={product?.name}
          slotProps={{ htmlInput: { maxLength: 120 } }}
        />

        <TextField
          label="Category"
          name="categoryId"
          select
          required
          defaultValue={product?.categoryId ?? ""}
          slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
        >
          <MenuItem value="" disabled>
            Choose a category
          </MenuItem>
          {categories.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label={kind === "chimney" ? "Description" : "Description (optional)"}
          name="body"
          required={kind === "chimney"}
          multiline
          minRows={3}
          defaultValue={product?.body}
          slotProps={{ htmlInput: { maxLength: 300 } }}
        />
      </Section>

      <Section title="Price and stock">
        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { sm: "1fr 1fr 1fr" } }}>
          <TextField
            label="Selling price"
            name="price"
            type="number"
            required={kind === "chimney"}
            defaultValue={product?.price ?? undefined}
            helperText={kind === "part" ? 'Empty: shows "Price on request", no Add to cart.' : undefined}
            slotProps={rupees}
          />
          <TextField
            label="MRP (optional)"
            name="mrp"
            type="number"
            defaultValue={product?.mrp ?? undefined}
            helperText="Shown crossed out when it is higher than the selling price."
            slotProps={rupees}
          />
          <TextField
            label="Stock (optional)"
            name="stock"
            type="number"
            defaultValue={product?.stock ?? undefined}
            helperText="Pieces you have. Empty: not counted, can always be ordered."
            slotProps={{ htmlInput: { min: 0, max: 100000, step: 1 } }}
          />
        </Box>
      </Section>

      <Section title="Photo">
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
          <Box
            sx={{
              width: 150,
              height: 150,
              p: 1,
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              display: "grid",
              placeItems: "center",
              color: "text.secondary",
              bgcolor: kind === "chimney" ? "#D9D0C6" : "#fff",
            }}
          >
            {preview ? (
              <Avatar
                src={preview}
                alt="Selected photo"
                variant="square"
                slotProps={{ img: { style: { objectFit: "contain" } } }}
                sx={{ width: "100%", height: 132, bgcolor: "transparent" }}
              />
            ) : (
              <ImageUp size={32} aria-hidden />
            )}
          </Box>
          <Box sx={{ flex: 1, minWidth: 200 }}>
            <Button component="label" variant="outlined" startIcon={<ImageUp size={18} />}>
              {preview ? "Change photo" : "Choose photo"}
              <input
                name="photo"
                type="file"
                className="sr-only"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  const big = Boolean(file && file.size > MAX_PHOTO_BYTES)
                  setTooBig(big)
                  setPreview(file && !big ? URL.createObjectURL(file) : (product?.image ?? ""))
                }}
              />
            </Button>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
              {kind === "chimney"
                ? "Best: PNG or WEBP with a transparent background. The website shows chimneys on a wall photo."
                : "Best: plain white background. Extra white space is trimmed for you."}
            </Typography>
          </Box>
        </Box>
      </Section>

      {tooBig && <Alert severity="error">Photo is too big. Use one under 10 MB.</Alert>}
      {state && !tooBig && <Alert severity="error">{state.error}</Alert>}
      <Box sx={{ display: "flex", gap: 1 }}>
        <Button
          type="submit"
          variant="contained"
          size="large"
          startIcon={<Save size={20} />}
          loading={pending}
          disabled={tooBig}
        >
          Save
        </Button>
        <Button
          component={Link}
          href={kind === "chimney" ? "/admin/chimneys" : "/admin/parts"}
          size="large"
          startIcon={<X size={20} />}
        >
          Cancel
        </Button>
      </Box>
    </Box>
  )
}
