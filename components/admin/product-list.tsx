"use client"

import { startTransition, useActionState, useEffect, useRef, useState } from "react"
import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Chip from "@mui/material/Chip"
import InputAdornment from "@mui/material/InputAdornment"
import MenuItem from "@mui/material/MenuItem"
import Paper from "@mui/material/Paper"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { ExternalLink, GripVertical, Pencil, Save, Search } from "lucide-react"
import { deleteProduct, reorderProducts, savePricesAndStock } from "@/app/admin/actions"
import ConfirmButton from "@/components/admin/confirm-button"
import IconAction from "@/components/admin/icon-action"
import Toast from "@/components/admin/toast"
import VisibilityButton from "@/components/admin/visibility-button"
import { useFadeIn } from "@/hooks/use-fade-in"
import { productPath } from "@/lib/product-path"
import type { Category, Kind, Product } from "@/lib/catalogue"
import { inr } from "@/lib/money"
import { lowStock, outOfStock } from "@/lib/stock"

const FORM_ID = "prices-and-stock"

const views = {
  all: { label: "All", match: () => true },
  low: { label: "Low stock", match: lowStock },
  out: { label: "Out of stock", match: outOfStock },
  unpriced: { label: "No price", match: (p: Product) => p.price === null },
  hidden: { label: "Hidden", match: (p: Product) => p.hidden },
}
export type View = keyof typeof views

// Phone: name, boxes, buttons under each other. Tablet: boxes under the name. Wide screens: one row.
const columns = { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) auto", lg: "minmax(0, 1fr) 150px 120px 164px" }

const serial = { width: { xs: 28, lg: 40 }, flexShrink: 0, fontVariantNumeric: "tabular-nums" }

// Products with search, filters, and price and stock boxes that are saved together.
export default function ProductList({
  kind,
  path,
  one,
  products,
  categories,
  initialView,
}: {
  kind: Kind
  path: string
  one: string
  products: Product[]
  categories: Category[]
  initialView: View
}) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState(0)
  const [view, setView] = useState<View>(initialView)
  const [state, action, pending] = useActionState(savePricesAndStock, null)
  const [changed, setChanged] = useState(false)
  const [saves, setSaves] = useState(0)
  const form = useRef<HTMLFormElement>(null)
  const list = useRef<HTMLUListElement>(null)
  useFadeIn(list, `${view} ${category}`)

  useEffect(() => {
    if (!state) return
    setSaves((n) => n + 1)
    if ("saved" in state) setChanged(false)
  }, [state])

  useEffect(() => {
    if (!changed) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [changed])

  // Product ids in the order on screen, ahead of the server while a move is saved.
  const [order, setOrder] = useState<number[] | null>(null)
  const [orderError, setOrderError] = useState(0)
  const rank = new Map(order?.map((id, i) => [id, i]))
  const sorted = [...products].sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) || 0)

  // Puts one product where another one is.
  const move = (ids: number[], id: number, to: number) => {
    const next = ids.filter((x) => x !== id)
    next.splice(ids.indexOf(to), 0, id)
    return next
  }
  const save = (ids: number[]) =>
    startTransition(async () => {
      try {
        await reorderProducts(kind, ids)
      } catch {
        setOrder(null)
        setOrderError((n) => n + 1)
      }
    })

  // Pointer events instead of HTML drag and drop, which does not work on touch screens.
  const drag = (id: number) => {
    const start = sorted.map((p) => p.id)
    let ids = start
    const onMove = (e: PointerEvent) => {
      if (e.clientY < 80) window.scrollBy(0, -20)
      if (e.clientY > window.innerHeight - 80) window.scrollBy(0, 20)
      const row = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("li[data-id]")
      const to = Number(row?.dataset.id)
      if (!to || to === id) return
      ids = move(ids, id, to)
      setOrder(ids)
    }
    const stop = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
      if (ids !== start) save(ids)
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)
  }

  // Arrow keys on the handle move a row past its neighbour on screen.
  const step = (id: number, by: number) => {
    const visible = [...shown.keys()]
    const to = visible[visible.indexOf(id) + by]
    if (!to) return
    const ids = move(
      sorted.map((p) => p.id),
      id,
      to,
    )
    setOrder(ids)
    save(ids)
  }

  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  // Product id to serial number, counted from 1 over the rows on screen.
  const shown = new Map(
    sorted
      .filter(
        (p) =>
          (!category || p.categoryId === category) &&
          views[view].match(p) &&
          words.every((w) => `${p.name} ${p.category}`.toLowerCase().includes(w)),
      )
      .map((p, i) => [p.id, i + 1]),
  )

  return (
    <>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, display: "grid", gap: 2 }}>
        <Box
          sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) 240px" } }}
        >
          <TextField
            size="small"
            type="search"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              htmlInput: { "aria-label": "Search products" },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} />
                  </InputAdornment>
                ),
              },
            }}
          />
          <TextField
            select
            size="small"
            label="Category"
            value={category}
            onChange={(e) => setCategory(Number(e.target.value))}
          >
            <MenuItem value={0}>All categories</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name} ({c.products})
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box role="group" aria-label="Show" sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {Object.entries(views).map(([key, { label, match }]) => (
            <Chip
              key={key}
              clickable
              component="button"
              aria-pressed={view === key}
              label={`${label} (${products.filter(match).length})`}
              color={view === key ? "primary" : "default"}
              onClick={() => setView(key as View)}
            />
          ))}
        </Box>
      </Paper>

      {/* The boxes sit in the rows, next to each row's own delete form, so they join this form by id. */}
      <form
        id={FORM_ID}
        ref={form}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          startTransition(() => action(data))
        }}
      >
        <input type="hidden" name="kind" value={kind} />
      </form>

      <Paper variant="outlined">
        <Box
          aria-hidden
          sx={{
            display: { xs: "none", lg: "grid" },
            gridTemplateColumns: columns,
            gap: 2,
            px: 2,
            py: 1.25,
            borderBottom: 1,
            borderColor: "divider",
            color: "text.secondary",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          <Box component="span" sx={{ display: "flex", gap: 2 }}>
            <Box component="span" sx={serial}>
              S.No.
            </Box>
            Product
          </Box>
          <span>Price</span>
          <span>Stock</span>
          <Box component="span" sx={{ textAlign: "right" }}>
            Actions
          </Box>
        </Box>
        <Box
          component="ul"
          ref={list}
          sx={{ m: 0, p: 0, listStyle: "none" }}
          onChange={(e) => {
            if ((e.target as unknown as HTMLInputElement).form === form.current) setChanged(true)
          }}
        >
          {sorted.map((p) => (
            // Hidden instead of removed, so a price typed before searching is not lost.
            <Box
              component="li"
              key={p.id}
              data-id={p.id}
              sx={{
                display: shown.has(p.id) ? "grid" : "none",
                gridTemplateColumns: columns,
                gap: { xs: 1.5, lg: 2 },
                alignItems: "center",
                px: 2,
                py: 1.5,
                borderBottom: 1,
                borderColor: "divider",
                "&:last-child": { borderBottom: 0 },
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, lg: 2 }, minWidth: 0 }}>
                <Box
                  component="button"
                  type="button"
                  aria-label={`Move ${p.name}. Drag, or use the up and down arrow keys.`}
                  title="Drag to reorder"
                  onPointerDown={(e: React.PointerEvent) => {
                    if (e.button !== 0) return
                    e.preventDefault()
                    drag(p.id)
                  }}
                  onKeyDown={(e: React.KeyboardEvent) => {
                    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
                    e.preventDefault()
                    step(p.id, e.key === "ArrowUp" ? -1 : 1)
                  }}
                  sx={{
                    display: "flex",
                    flexShrink: 0,
                    border: 0,
                    p: 0.5,
                    mx: -0.5,
                    bgcolor: "transparent",
                    color: "text.secondary",
                    cursor: "grab",
                    touchAction: "none",
                  }}
                >
                  <GripVertical size={18} />
                </Box>
                <Typography variant="body2" color="textSecondary" sx={serial}>
                  #{shown.get(p.id)}
                </Typography>
                <Avatar
                  src={p.image}
                  alt=""
                  variant="rounded"
                  slotProps={{ img: { loading: "lazy", style: { objectFit: "contain" } } }}
                  sx={{ width: 52, height: 52, bgcolor: "transparent", opacity: p.hidden ? 0.45 : 1 }}
                />
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, lineHeight: 1.35 }}>{p.name}</Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 1, rowGap: 0.5 }}>
                    <Typography variant="body2" color="textSecondary">
                      {p.category}
                      {p.mrp !== null && `, MRP ${inr(p.mrp)}`}
                    </Typography>
                    {p.hidden && <Chip label="Hidden" size="small" />}
                    {outOfStock(p) && <Chip label="Out of stock" size="small" color="error" />}
                    {lowStock(p) && <Chip label="Low stock" size="small" color="warning" />}
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: { xs: "grid", lg: "contents" },
                  gridTemplateColumns: "1fr 1fr",
                  gap: 1.5,
                  gridColumn: "1 / -1",
                  order: { xs: 1, lg: 0 },
                }}
              >
                {/* The keys reload a box when its saved value changes. */}
                <TextField
                  key={`price-${p.price}`}
                  name={`price-${p.id}`}
                  type="number"
                  size="small"
                  defaultValue={p.price ?? ""}
                  placeholder="No price"
                  slotProps={{
                    htmlInput: { form: FORM_ID, min: 1, max: 10000000, step: 1, "aria-label": `Price of ${p.name}` },
                    input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> },
                  }}
                />
                <TextField
                  key={`stock-${p.stock}`}
                  name={`stock-${p.id}`}
                  type="number"
                  size="small"
                  defaultValue={p.stock ?? ""}
                  placeholder="Not set"
                  slotProps={{
                    htmlInput: { form: FORM_ID, min: 0, max: 100000, step: 1, "aria-label": `Stock of ${p.name}` },
                    input: {
                      endAdornment: (
                        <InputAdornment position="end" sx={{ display: { lg: "none" } }}>
                          in stock
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <input type="hidden" form={FORM_ID} name={`stock-was-${p.id}`} value={p.stock ?? ""} />
              </Box>
              <Box sx={{ display: "flex", justifyContent: "flex-end", mr: -1, order: { xs: 2, sm: 0 } }}>
                <VisibilityButton product={p} />
                <IconAction
                  tip={p.hidden ? "Hidden from website" : "View on website"}
                  label={`View ${p.name} on website`}
                  href={productPath(p)}
                  newTab
                  disabled={p.hidden}
                >
                  <ExternalLink size={19} />
                </IconAction>
                <IconAction tip="Edit" label={`Edit ${p.name}`} color="primary" href={`${path}/${p.id}`}>
                  <Pencil size={19} />
                </IconAction>
                <form action={deleteProduct}>
                  <input type="hidden" name="kind" value={kind} />
                  <input type="hidden" name="id" value={p.id} />
                  <ConfirmButton
                    title={`Delete ${one}?`}
                    message={`"${p.name}" will be removed from the website. This cannot be undone.`}
                    label={`Delete ${p.name}`}
                  />
                </form>
              </Box>
            </Box>
          ))}
        </Box>
        {shown.size === 0 && (
          <Typography color="textSecondary" sx={{ p: 4, textAlign: "center" }}>
            {products.length === 0
              ? "Nothing here yet. Add the first one with the button above."
              : "No product matches."}
          </Typography>
        )}
      </Paper>
      <Typography variant="body2" color="textSecondary" sx={{ mt: 1.5 }}>
        Stock goes down with every order and comes back when an order is cancelled. Leave it empty if you do not count a
        product: it can then always be ordered. Hidden products stay here but are not shown or sold on the website.
      </Typography>

      {changed && (
        <Paper
          elevation={6}
          role="region"
          aria-label="Unsaved changes"
          sx={{
            position: "sticky",
            bottom: 16,
            mt: 2,
            zIndex: 2,
            px: 2,
            py: 1.5,
            display: "flex",
            gap: 2,
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "#221D19",
            color: "#fff",
          }}
        >
          <Typography>Unsaved prices or stock</Typography>
          <Button type="submit" form={FORM_ID} variant="contained" startIcon={<Save size={18} />} loading={pending}>
            Save changes
          </Button>
        </Paper>
      )}
      {orderError > 0 && <Toast key={`order-${orderError}`} error message="The new order was not saved. Try again." />}
      {state && saves > 0 && (
        <Toast
          key={saves}
          error={"error" in state}
          message={"error" in state ? state.error : state.saved ? "Saved." : "Nothing changed."}
        />
      )}
    </>
  )
}
