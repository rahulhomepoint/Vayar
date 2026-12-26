import type { RowDataPacket } from "mysql2/promise"
import { unstable_cache } from "next/cache"
import { seedCategories, seedProducts } from "@/lib/catalogue-seed"
import { databaseConfigured, db } from "@/lib/db"

// Reads the shop's products and categories. Changes are made in app/admin/actions.ts.

export type Kind = "chimney" | "part"
export type Category = { id: number; kind: Kind; name: string; products: number }
export type Product = {
  id: number
  kind: Kind
  name: string
  categoryId: number
  category: string
  categoryPosition: number
  image: string
  body: string
  mrp: number | null
  // null: "Price on request", cannot be ordered online.
  price: number | null
  // null: not counted, can always be ordered.
  stock: number | null
  // Only the admin panel sees hidden products.
  hidden: boolean
}

// In display order.
export async function listCategories(kind: Kind) {
  const [rows] = await db().execute<(Category & RowDataPacket)[]>(
    `SELECT c.id, c.kind, c.name, COUNT(p.id) AS products
     FROM categories c LEFT JOIN products p ON p.category_id = c.id
     WHERE c.kind = ? GROUP BY c.id ORDER BY c.position, c.id`,
    [kind],
  )
  return rows
}

const selectProducts = `SELECT p.id, c.kind, p.name, p.category_id AS categoryId, c.name AS category,
    p.image, p.body, p.mrp, p.price, p.stock, p.hidden, c.position AS categoryPosition
  FROM products p JOIN categories c ON c.id = p.category_id`

// Hidden products are left out unless asked for, so public pages cannot show or sell them.
type Options = { withHidden?: boolean }

async function query(where: string, values: (string | number)[], { withHidden }: Options): Promise<Product[]> {
  const [rows] = await db().execute<(Product & RowDataPacket)[]>(
    `${selectProducts} WHERE ${where}${withHidden ? "" : " AND NOT p.hidden"} ORDER BY p.position, c.position, c.id, p.id`,
    values,
  )
  return rows.map((p) => ({ ...p, hidden: Boolean(p.hidden) }))
}

// Without a database the website shows the starting catalogue; nothing can be ordered then.
const starting = (): Product[] =>
  seedCategories.flatMap(({ kind, names }) =>
    names.flatMap((category, categoryId) =>
      seedProducts.flatMap((p, i) =>
        p.category === category
          ? [
              {
                body: "",
                mrp: null,
                price: p.mrp ?? null,
                stock: null,
                hidden: false,
                ...p,
                id: i + 1,
                kind,
                categoryId,
                categoryPosition: categoryId,
              },
            ]
          : [],
      ),
    ),
  )

// Public pages reuse the last list instead of asking the database on every visit. Admin
// changes and orders clear it through PRODUCTS_TAG, so they show at once; changes made
// directly in the database show within a minute.
export const PRODUCTS_TAG = "products"
const publicList = unstable_cache((kind: Kind) => query("c.kind = ?", [kind], {}), ["public-products"], {
  tags: [PRODUCTS_TAG],
  revalidate: 60,
})

// In the order set in the admin panel. Until then: by category, oldest first within each.
export async function listProducts(kind: Kind, options: Options = {}) {
  if (!databaseConfigured()) return starting().filter((p) => p.kind === kind)
  return options.withHidden ? query("c.kind = ?", [kind], options) : publicList(kind)
}

// Always read from the database: the cart and checkout need the current price and stock.
// Ids that no longer exist are left out.
export async function getProducts(ids: number[], options: Options = {}) {
  if (ids.length === 0) return []
  if (!databaseConfigured()) return starting().filter((p) => ids.includes(p.id))
  return query(`p.id IN (${ids.map(() => "?").join(", ")})`, ids, options)
}

export async function getProduct(id: number, options: Options = {}) {
  if (options.withHidden) return (await getProducts([id], options))[0] as Product | undefined
  const lists = await Promise.all([listProducts("chimney"), listProducts("part")])
  return lists.flat().find((p) => p.id === id)
}
