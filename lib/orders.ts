import type { PoolConnection, RowDataPacket } from "mysql2/promise"
import { db } from "@/lib/db"
import type { OrderStatus } from "@/lib/order-status"

export type Order = {
  id: number
  status: OrderStatus
  name: string
  mobile: string
  email: string
  address: string
  city: string
  state: string
  pincode: string
  note: string
  total: number
  createdAt: number
}
// The photo is the product's current one: null once the product is deleted.
export type OrderItem = { productId: number; name: string; price: number; quantity: number; image: string | null }

export const orderNumber = (id: number) => `VY${1000 + id}`

// Unix time, so the database server's time zone does not matter.
const selectOrders = `SELECT id, status, name, mobile, email, address, city, state, pincode, note, total,
  UNIX_TIMESTAMP(created_at) AS createdAt FROM orders`

export const orderDate = (order: Order) =>
  new Date(order.createdAt * 1000).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  })

// Newest first.
export async function listOrders(status?: OrderStatus, limit = 500) {
  const [rows] = await db().execute<(Order & RowDataPacket)[]>(
    `${selectOrders} ${status ? "WHERE status = ?" : ""} ORDER BY id DESC LIMIT ${Number(limit)}`,
    status ? [status] : [],
  )
  return rows
}

export async function countOrders() {
  const [rows] = await db().execute<RowDataPacket[]>("SELECT status, COUNT(*) AS n FROM orders GROUP BY status")
  return Object.fromEntries(rows.map((r) => [r.status, r.n])) as Partial<Record<OrderStatus, number>>
}

async function withItems(where: string, value: string | number) {
  const [orders] = await db().execute<(Order & RowDataPacket)[]>(`${selectOrders} WHERE ${where} = ?`, [value])
  if (!orders[0]) return undefined
  const [items] = await db().execute<(OrderItem & RowDataPacket)[]>(
    `SELECT i.product_id AS productId, i.name, i.price, i.quantity, p.image
     FROM order_items i LEFT JOIN products p ON p.id = i.product_id
     WHERE i.order_id = ? ORDER BY i.id`,
    [orders[0].id],
  )
  return { order: orders[0] as Order, items: items as OrderItem[] }
}

export const getOrder = (id: number) => withItems("id", id)
export const getOrderByToken = (token: string) => withItems("token", token)

// --- Stock ---
// Always inside a transaction, and in order of product id, so two orders cannot
// sell the same piece or block each other.

export class StockError extends Error {}

// Takes pieces off a product's stock. Returns false when the product is not counted.
export async function takeStock(connection: PoolConnection, productId: number, quantity: number) {
  const [rows] = await connection.execute<RowDataPacket[]>("SELECT name, stock FROM products WHERE id = ? FOR UPDATE", [
    productId,
  ])
  const product = rows[0]
  if (!product || product.stock === null) return false
  if (product.stock < quantity) {
    throw new StockError(
      product.stock === 0 ? `${product.name} is out of stock.` : `Not enough ${product.name} in stock for this order.`,
    )
  }
  await connection.execute("UPDATE products SET stock = stock - ? WHERE id = ?", [quantity, productId])
  return true
}

// Cancelling an order puts its pieces back; reopening it takes them again.
export async function changeOrderStatus(id: number, status: OrderStatus) {
  const connection = await db().getConnection()
  try {
    await connection.beginTransaction()
    const [orders] = await connection.execute<RowDataPacket[]>("SELECT status FROM orders WHERE id = ? FOR UPDATE", [
      id,
    ])
    const before = orders[0]?.status as OrderStatus | undefined
    if (before && before !== status) {
      if (before === "cancelled" || status === "cancelled") {
        const [items] = await connection.execute<RowDataPacket[]>(
          "SELECT id, product_id, quantity, from_stock FROM order_items WHERE order_id = ? ORDER BY product_id",
          [id],
        )
        for (const item of items) {
          let fromStock = false
          if (before === "cancelled") {
            fromStock = await takeStock(connection, item.product_id, item.quantity)
          } else if (item.from_stock) {
            // Stays "not counted" if counting was turned off since the order.
            await connection.execute("UPDATE products SET stock = stock + ? WHERE id = ?", [
              item.quantity,
              item.product_id,
            ])
          }
          await connection.execute("UPDATE order_items SET from_stock = ? WHERE id = ?", [fromStock, item.id])
        }
      }
      await connection.execute("UPDATE orders SET status = ? WHERE id = ?", [status, id])
    }
    await connection.commit()
  } catch (e) {
    await connection.rollback()
    throw e
  } finally {
    connection.release()
  }
}

// Value of orders placed in the last 30 days, without cancelled ones.
export async function recentSales() {
  const [rows] = await db().execute<RowDataPacket[]>(
    `SELECT COUNT(*) AS orders, CAST(COALESCE(SUM(total), 0) AS UNSIGNED) AS total FROM orders
     WHERE status <> 'cancelled' AND created_at > NOW() - INTERVAL 30 DAY`,
  )
  return rows[0] as { orders: number; total: number }
}
