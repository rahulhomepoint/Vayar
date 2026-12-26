"use server"

import type { ResultSetHeader, RowDataPacket } from "mysql2/promise"
import { revalidatePath, revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import {
  adminConfigured,
  checkLogin,
  checkPassword,
  endSession,
  normalisePhone,
  requireAdmin,
  saveLogin,
  startSession,
} from "@/lib/admin-auth"
import { MIN_PASSWORD } from "@/lib/admin-password"
import { getProduct, listCategories, listProducts, PRODUCTS_TAG, type Kind } from "@/lib/catalogue"
import { db } from "@/lib/db"
import { inr } from "@/lib/money"
import { isOrderStatus } from "@/lib/order-status"
import { changeOrderStatus, StockError } from "@/lib/orders"
import { PhotoAccessError, photoStorageConfigured, removePhoto, storePhoto } from "@/lib/photo-storage"
import { toProductImage } from "@/lib/product-image"

export type FormState = { error: string } | null

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim()
const listPath = (kind: Kind) => (kind === "chimney" ? "/admin/chimneys" : "/admin/parts")
const refresh = () => {
  revalidateTag(PRODUCTS_TAG)
  revalidatePath("/", "layout")
}

function readKind(form: FormData): Kind {
  const kind = text(form, "kind")
  if (kind !== "chimney" && kind !== "part") throw new Error("Unknown product kind")
  return kind
}

// null when left empty, undefined when it is not a whole number in range.
function readNumber(form: FormData, name: string, min: number, max: number) {
  const value = text(form, name)
  if (!value) return null
  const number = Number(value)
  return Number.isInteger(number) && number >= min && number <= max ? number : undefined
}
const readRupees = (form: FormData, name: string) => readNumber(form, name, 1, 10_000_000)
const readStock = (form: FormData, name: string) => readNumber(form, name, 0, 100_000)

// Orders change the stock while a page is open. The form sends the count it showed,
// and a new count is saved only if that is still the count in the database.
const stockMoved = (name: string) => ({
  error: `Stock of ${name} changed while this page was open, for example by an order. Reload the page and try again.`,
})

const isError = (e: unknown, code: string) => (e as { code?: string }).code === code

// --- Login ---

// Wrong passwords across all visitors; a flood of guesses pauses new logins and
// login changes but does not sign out an admin who is already in.
const MAX_FAILURES = 10
const WINDOW_MS = 15 * 60 * 1000
let failures: number[] = []

function tooManyFailures() {
  failures = failures.filter((t) => t > Date.now() - WINDOW_MS)
  return failures.length >= MAX_FAILURES ? { error: "Too many wrong tries. Try again in 15 minutes." } : null
}

export async function login(_state: FormState, form: FormData): Promise<FormState> {
  if (!(await adminConfigured())) return { error: "Login is not set up. Fill in the ADMIN_ lines in .env.local." }
  const blocked = tooManyFailures()
  if (blocked) return blocked
  if (!(await checkLogin(text(form, "phone"), String(form.get("password") ?? "")))) {
    failures.push(Date.now())
    return { error: "Wrong number or password." }
  }
  failures = []
  await startSession()
  redirect("/admin")
}

export async function logout() {
  await endSession()
  redirect("/admin/login")
}

export type ProfileState = { error: string } | { saved: true } | null

// Changes the login number, the password or both. Other devices are signed out.
export async function changeLogin(_state: ProfileState, form: FormData): Promise<ProfileState> {
  await requireAdmin()
  const phone = normalisePhone(text(form, "phone"))
  if (!/^[6-9]\d{9}$/.test(phone)) return { error: "Enter a 10-digit Indian mobile number." }
  const newPassword = String(form.get("newPassword") ?? "")
  if (newPassword && (newPassword.length < MIN_PASSWORD || newPassword.length > 200)) {
    return { error: `Use at least ${MIN_PASSWORD} characters for the new password.` }
  }
  if (newPassword !== String(form.get("repeatPassword") ?? "")) return { error: "The two new passwords do not match." }

  const blocked = tooManyFailures()
  if (blocked) return blocked
  const password = String(form.get("password") ?? "")
  if (!(await checkPassword(password))) {
    failures.push(Date.now())
    return { error: "The current password is wrong." }
  }
  await saveLogin(phone, newPassword || password)
  await startSession()
  return { saved: true }
}

// --- Chimneys and spare parts ---

const MAX_PHOTO_BYTES = 10 * 1024 * 1024

export async function saveProduct(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin()
  const kind = readKind(form)
  const id = Number(form.get("id")) || null
  const existing = id ? await getProduct(id, { withHidden: true }) : undefined
  if (id && existing?.kind !== kind) return { error: "This product no longer exists." }

  const name = text(form, "name")
  if (!name || name.length > 120) return { error: "Enter a name of up to 120 letters." }
  const categoryId = Number(form.get("categoryId"))
  if (!(await listCategories(kind)).some((c) => c.id === categoryId)) return { error: "Choose a category." }

  const body = text(form, "body")
  if (body.length > 300 || (kind === "chimney" && !body)) return { error: "Enter a description of up to 300 letters." }
  const mrp = readRupees(form, "mrp")
  const price = readRupees(form, "price")
  if (mrp === undefined || price === undefined) return { error: "Enter prices in whole rupees." }
  if (kind === "chimney" && price === null) return { error: "Enter the selling price." }
  if (price !== null && mrp !== null && price > mrp) return { error: "The selling price cannot be more than the MRP." }
  const stock = readStock(form, "stock")
  const stockWas = readStock(form, "stockWas")
  if (stock === undefined || stockWas === undefined) return { error: "Enter the stock as a whole number, 0 or more." }

  const photo = form.get("photo")
  let upload: Buffer | null = null
  if (photo instanceof File && photo.size > 0) {
    if (!photoStorageConfigured()) return { error: "Photo storage is not set up. Fill in the R2_ lines in .env.local." }
    if (photo.size > MAX_PHOTO_BYTES) return { error: "Photo is too big. Use one under 10 MB." }
    upload = await toProductImage(photo, kind)
    if (!upload) return { error: "This file could not be read as a photo. Use JPG, PNG or WEBP." }
  } else if (!existing) {
    return { error: "Choose a photo." }
  }

  let image = existing?.image ?? ""
  if (upload) {
    try {
      image = await storePhoto(upload)
    } catch (e) {
      console.error("Photo upload failed", e)
      if (e instanceof PhotoAccessError) {
        return {
          error:
            "Cloudflare R2 did not allow the upload. Create an R2 token with Object Read & Write permission and put its keys in the R2_ lines of .env.local.",
        }
      }
      return { error: "The photo could not be uploaded. Please try again." }
    }
  }
  try {
    if (existing) {
      const newStock = Number(stock !== stockWas)
      const [result] = await db().execute<ResultSetHeader>(
        `UPDATE products SET category_id = ?, name = ?, image = ?, body = ?, mrp = ?, price = ?, stock = IF(?, ?, stock)
         WHERE id = ? AND (? = 0 OR stock <=> ?)`,
        [categoryId, name, image, body, mrp, price, newStock, stock, existing.id, newStock, stockWas],
      )
      if (result.affectedRows === 0) {
        if (upload) await removePhoto(image)
        return stockMoved(name)
      }
    } else {
      await db().execute(
        // A new product goes to the end of the list.
        `INSERT INTO products (category_id, name, image, body, mrp, price, stock, position)
         SELECT ?, ?, ?, ?, ?, ?, ?, COALESCE(MAX(position), 0) + 1 FROM products`,
        [categoryId, name, image, body, mrp, price, stock],
      )
    }
  } catch (e) {
    if (upload) await removePhoto(image)
    throw e
  }
  if (upload && existing) await removePhoto(existing.image)
  refresh()
  redirect(`${listPath(kind)}?done=saved&id=${id ?? "new"}`)
}

// ids: every product of this kind, in its new order.
export async function reorderProducts(kind: Kind, ids: number[]) {
  await requireAdmin()
  if (kind !== "chimney" && kind !== "part") throw new Error("Unknown product kind")
  const connection = await db().getConnection()
  try {
    await connection.beginTransaction()
    for (const [i, id] of ids.entries()) {
      await connection.execute(
        "UPDATE products p JOIN categories c ON c.id = p.category_id SET p.position = ? WHERE p.id = ? AND c.kind = ?",
        [i + 1, Number(id) || 0, kind],
      )
    }
    await connection.commit()
  } catch (e) {
    await connection.rollback()
    throw e
  } finally {
    connection.release()
  }
  refresh()
}

export async function setProductHidden(form: FormData) {
  await requireAdmin()
  await db().execute("UPDATE products SET hidden = ? WHERE id = ?", [
    form.get("hidden") === "1",
    Number(form.get("id")) || 0,
  ])
  refresh()
}

export async function deleteProduct(form: FormData) {
  await requireAdmin()
  const kind = readKind(form)
  const product = await getProduct(Number(form.get("id")) || 0, { withHidden: true })
  if (product?.kind === kind) {
    await db().execute("DELETE FROM products WHERE id = ?", [product.id])
    await removePhoto(product.image)
    refresh()
  }
  redirect(`${listPath(kind)}?done=deleted&id=${product?.id ?? ""}`)
}

export type ListState = { error: string } | { saved: number } | null

// Saves the price and stock boxes of the product list in one go: price-<id>, stock-<id>
// and stock-was-<id>, the count the page showed. Saves everything or nothing.
export async function savePricesAndStock(_state: ListState, form: FormData): Promise<ListState> {
  await requireAdmin()
  const kind = readKind(form)
  const updates: { name: string; sql: string; values: (number | null)[] }[] = []
  for (const p of await listProducts(kind, { withHidden: true })) {
    if (!form.has(`price-${p.id}`)) continue
    const price = readRupees(form, `price-${p.id}`)
    if (price === undefined) return { error: `${p.name}: enter the price in whole rupees.` }
    if (price === null && kind === "chimney") return { error: `${p.name}: enter a price.` }
    if (price !== null && p.mrp !== null && price > p.mrp) {
      return { error: `${p.name}: the price cannot be more than its MRP of ${inr(p.mrp)}.` }
    }
    if (price !== p.price) {
      updates.push({ name: p.name, sql: "UPDATE products SET price = ? WHERE id = ?", values: [price, p.id] })
    }
    const stock = readStock(form, `stock-${p.id}`)
    const was = readStock(form, `stock-was-${p.id}`)
    if (stock === undefined || was === undefined) return { error: `${p.name}: enter the stock as a whole number.` }
    if (stock !== was) {
      updates.push({
        name: p.name,
        sql: "UPDATE products SET stock = ? WHERE id = ? AND stock <=> ?",
        values: [stock, p.id, was],
      })
    }
  }
  const connection = await db().getConnection()
  try {
    await connection.beginTransaction()
    for (const { name, sql, values } of updates) {
      const [result] = await connection.execute<ResultSetHeader>(sql, values)
      if (result.affectedRows === 0) {
        await connection.rollback()
        return stockMoved(name)
      }
    }
    await connection.commit()
  } catch (e) {
    await connection.rollback()
    throw e
  } finally {
    connection.release()
  }
  refresh()
  return { saved: updates.length }
}

// --- Orders ---

export async function setOrderStatus(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin()
  const status = text(form, "status")
  if (!isOrderStatus(status)) return { error: "Choose a status." }
  try {
    await changeOrderStatus(Number(form.get("id")) || 0, status)
  } catch (e) {
    if (e instanceof StockError) return { error: `This order cannot be reopened. ${e.message}` }
    throw e
  }
  refresh()
  return null
}

// --- Categories ---

const DUPLICATE = { error: "A category with this name already exists." }

function readCategoryName(form: FormData) {
  const name = text(form, "name")
  return name && name.length <= 60 ? name : null
}

export async function addCategory(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin()
  const kind = readKind(form)
  const name = readCategoryName(form)
  if (!name) return { error: "Enter a name of up to 60 letters." }
  try {
    await db().execute(
      `INSERT INTO categories (kind, name, position)
       SELECT ?, ?, COALESCE(MAX(position), -1) + 1 FROM categories WHERE kind = ?`,
      [kind, name, kind],
    )
  } catch (e) {
    if (isError(e, "ER_DUP_ENTRY")) return DUPLICATE
    throw e
  }
  refresh()
  return null
}

export async function renameCategory(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin()
  const name = readCategoryName(form)
  if (!name) return { error: "Enter a name of up to 60 letters." }
  try {
    await db().execute("UPDATE categories SET name = ? WHERE id = ?", [name, Number(form.get("id"))])
  } catch (e) {
    if (isError(e, "ER_DUP_ENTRY")) return DUPLICATE
    throw e
  }
  refresh()
  return null
}

export async function moveCategory(form: FormData) {
  await requireAdmin()
  const kind = readKind(form)
  const connection = await db().getConnection()
  try {
    await connection.beginTransaction()
    const [rows] = await connection.execute<RowDataPacket[]>(
      "SELECT id FROM categories WHERE kind = ? ORDER BY position, id FOR UPDATE",
      [kind],
    )
    const ids = rows.map((r) => r.id as number)
    const from = ids.indexOf(Number(form.get("id")))
    const to = from + (form.get("direction") === "up" ? -1 : 1)
    if (from >= 0 && to >= 0 && to < ids.length) {
      ;[ids[from], ids[to]] = [ids[to], ids[from]]
      for (const [position, id] of ids.entries()) {
        await connection.execute("UPDATE categories SET position = ? WHERE id = ?", [position, id])
      }
    }
    await connection.commit()
  } catch (e) {
    await connection.rollback()
    throw e
  } finally {
    connection.release()
  }
  refresh()
}

export async function deleteCategory(_state: FormState, form: FormData): Promise<FormState> {
  await requireAdmin()
  try {
    // The database refuses while products still use the category.
    await db().execute("DELETE FROM categories WHERE id = ?", [Number(form.get("id"))])
  } catch (e) {
    if (isError(e, "ER_ROW_IS_REFERENCED_2")) return { error: "Move or delete its products first." }
    throw e
  }
  refresh()
  return null
}
