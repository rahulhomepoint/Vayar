"use server"

import type { ResultSetHeader, RowDataPacket } from "mysql2/promise"
import { revalidatePath, revalidateTag } from "next/cache"
import { getProducts, PRODUCTS_TAG } from "@/lib/catalogue"
import { databaseConfigured, db } from "@/lib/db"
import { phoneText } from "@/lib/contact"
import { StockError, takeStock } from "@/lib/orders"
import { serviceStates } from "@/lib/service-area"

export type CheckoutResult = { error: string } | { placed: string } | null

const MAX_QUANTITY = 20
const ORDERS_PER_HOUR = 5

// `cart` is JSON of [productId, quantity][]; `total` is what the customer saw.
// Prices always come from the database, never from the browser.
export async function placeOrder(_state: CheckoutResult, form: FormData): Promise<CheckoutResult> {
  if (!databaseConfigured()) return { error: `Online ordering is not open yet. Please call us on ${phoneText} to order.` }
  const text = (name: string) => String(form.get(name) ?? "").trim()

  const token = text("token")
  if (!/^[0-9a-f]{32}$/.test(token)) return { error: "Please reload the page and try again." }

  const name = text("name")
  if (!name || name.length > 100) return { error: "Enter your full name." }
  const mobile = text("mobile").replace(/\D/g, "").slice(-10)
  if (!/^[6-9]\d{9}$/.test(mobile)) return { error: "Enter a 10-digit Indian mobile number." }
  const email = text("email")
  if (email && (email.length > 150 || !/^\S+@\S+\.\S+$/.test(email))) return { error: "Check your email address." }
  const address = text("address")
  if (address.length < 8 || address.length > 300) return { error: "Enter your full address, up to 300 letters." }
  const city = text("city")
  if (!city || city.length > 80) return { error: "Enter your city or town." }
  const state = text("state")
  if (!serviceStates.includes(state)) return { error: "Choose your state." }
  const pincode = text("pincode")
  if (!/^[1-9]\d{5}$/.test(pincode)) return { error: "Enter a 6-digit PIN code." }
  const note = text("note")
  if (note.length > 300) return { error: "Keep the note under 300 letters." }

  let wanted: Map<number, number>
  try {
    wanted = new Map(JSON.parse(text("cart")))
  } catch {
    return { error: "Please reload the page and try again." }
  }
  const valid = [...wanted].every(
    ([id, n]) => Number.isInteger(id) && id > 0 && Number.isInteger(n) && n >= 1 && n <= MAX_QUANTITY,
  )
  if (!valid || wanted.size > 200) return { error: "Please reload the page and try again." }
  if (wanted.size === 0) return { error: "Your cart is empty." }

  const products = await getProducts([...wanted.keys()])
  if (products.length !== wanted.size)
    return { error: "A product in your cart is no longer sold. Please check your cart." }
  const items: { id: number; name: string; price: number; quantity: number }[] = []
  for (const p of products) {
    if (p.price === null) return { error: `${p.name} cannot be ordered right now. Please check your cart.` }
    items.push({ id: p.id, name: p.name, price: p.price, quantity: wanted.get(p.id)! })
  }
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  if (total !== Number(text("total"))) return { error: "A price has changed. Reload the page to see the new total." }

  const connection = await db().getConnection()
  try {
    // A repeated submit (double tap, lost reply) returns the order already placed.
    const [same] = await connection.execute<RowDataPacket[]>("SELECT id FROM orders WHERE token = ?", [token])
    if (same.length) return { placed: token }
    const [[recent]] = await connection.execute<RowDataPacket[]>(
      "SELECT COUNT(*) AS n FROM orders WHERE mobile = ? AND created_at > NOW() - INTERVAL 1 HOUR",
      [mobile],
    )
    if (recent.n >= ORDERS_PER_HOUR) return { error: `Too many orders from this number. Please call us on ${phoneText} instead.` }

    await connection.beginTransaction()
    const [order] = await connection.execute<ResultSetHeader>(
      `INSERT INTO orders (token, name, mobile, email, address, city, state, pincode, note, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [token, name, mobile, email, address, city, state, pincode, note, total],
    )
    const rows = []
    for (const i of items.sort((a, b) => a.id - b.id)) {
      const fromStock = await takeStock(connection, i.id, i.quantity)
      rows.push([order.insertId, i.id, i.name, i.price, i.quantity, fromStock])
    }
    await connection.query(
      "INSERT INTO order_items (order_id, product_id, name, price, quantity, from_stock) VALUES ?",
      [rows],
    )
    await connection.commit()
  } catch (e) {
    await connection.rollback()
    if ((e as { code?: string }).code === "ER_DUP_ENTRY") return { placed: token }
    if (e instanceof StockError) return { error: e.message }
    console.error("Order failed", e)
    return { error: `Your order could not be saved. Please try again, or call us on ${phoneText}.` }
  } finally {
    connection.release()
  }
  // The stock went down.
  revalidateTag(PRODUCTS_TAG)
  revalidatePath("/admin", "layout")
  return { placed: token }
}
