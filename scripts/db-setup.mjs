// npm run db:setup [-- --port=3306] [-- --reset-login]
//
// DATABASE_URL already set: creates the tables there and fills them if empty.
// Not set: asks for the MySQL admin login once, creates the vayar_shop database and
// a user that can reach only that database, and saves DATABASE_URL to .env.local.
// Safe to run again, and needed after an update that changes the tables: it adds what
// is missing and never replaces products that are already there.
//
// --reset-login: for a forgotten admin password. Forgets the login saved on the Profile
// page, so ADMIN_PHONE and ADMIN_PASSWORD from .env.local work again.

import { randomBytes } from "node:crypto"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { createInterface } from "node:readline"
import mysql from "mysql2/promise"
import { seedCategories, seedProducts } from "../lib/catalogue-seed.ts"

const envFile = ".env.local"
if (existsSync(envFile)) process.loadEnvFile(envFile)

async function askAdminLogin() {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY })
  const lines = rl[Symbol.asyncIterator]()
  rl.setPrompt("MySQL admin user (press Enter for root): ")
  rl.prompt()
  const user = ((await lines.next()).value ?? "").trim() || "root"
  rl.setPrompt(`Password for ${user} (hidden while you type), then Enter: `)
  rl.prompt()
  rl._writeToOutput = () => {}
  const password = (await lines.next()).value ?? ""
  rl.close()
  console.log()
  return { user, password }
}

async function createDatabase() {
  const port = Number(process.argv.find((a) => a.startsWith("--port="))?.slice(7) ?? 3306)
  // MySQL 8+ sends its login key in the clear without TLS. Safe here: this never leaves the computer.
  const admin = await mysql.createConnection({
    host: "localhost",
    port,
    allowPublicKeyRetrieval: true,
    ...(await askAdminLogin()),
  })
  const password = randomBytes(18).toString("base64url")
  try {
    await admin.query("CREATE DATABASE IF NOT EXISTS vayar_shop CHARACTER SET utf8mb4")
    await admin.query("CREATE USER IF NOT EXISTS 'vayar_app'@'localhost'")
    await admin.query("ALTER USER 'vayar_app'@'localhost' IDENTIFIED BY ?", [password])
    await admin.query("GRANT ALL PRIVILEGES ON vayar_shop.* TO 'vayar_app'@'localhost'")
  } finally {
    await admin.end()
  }
  const url = `mysql://vayar_app:${password}@localhost:${port}/vayar_shop?allowPublicKeyRetrieval=true`
  const env = existsSync(envFile) ? readFileSync(envFile, "utf8").trimEnd() + "\n" : ""
  writeFileSync(envFile, `${env}DATABASE_URL=${url}\n`)
  console.log(`Database vayar_shop created. Login saved in ${envFile}.`)
  return url
}

// Brings databases made by earlier versions up to date. Each step is skipped once done.
async function upgrade(db) {
  const has = async (table, column) => (await db.query(`SHOW COLUMNS FROM ${table} LIKE ?`, [column]))[0].length > 0
  if (!(await has("products", "price"))) {
    await db.query("ALTER TABLE products ADD price INT UNSIGNED NULL")
    await db.query("UPDATE products SET price = mrp")
    console.log("Added prices. Products with an MRP now sell at that MRP.")
  }
  if (!(await has("products", "stock"))) {
    await db.query("ALTER TABLE products ADD stock INT UNSIGNED NULL")
    console.log("Added stock counts. Fill them in on the admin panel.")
  }
  if (await has("products", "in_stock")) {
    await db.query("UPDATE products SET stock = 0 WHERE in_stock = FALSE AND stock IS NULL")
    await db.query("ALTER TABLE products DROP in_stock")
  }
  if (!(await has("products", "hidden"))) {
    await db.query("ALTER TABLE products ADD hidden BOOLEAN NOT NULL DEFAULT FALSE")
    console.log("Added show and hide. All products are shown for now.")
  }
  if (!(await has("products", "position"))) {
    await db.query("ALTER TABLE products ADD position INT NOT NULL DEFAULT 0")
    console.log("Added drag to reorder. The order stays as it was until you move a product.")
  }
  if (!(await has("order_items", "from_stock"))) {
    await db.query("ALTER TABLE order_items ADD from_stock BOOLEAN NOT NULL DEFAULT FALSE")
  }
}

async function fill(db) {
  const [[{ n }]] = await db.query("SELECT COUNT(*) AS n FROM categories")
  if (n > 0) return console.log("Products are already there, left as they are.")
  await db.beginTransaction()
  const ids = new Map()
  for (const { kind, names } of seedCategories) {
    for (const [position, name] of names.entries()) {
      const [r] = await db.execute("INSERT INTO categories (kind, name, position) VALUES (?, ?, ?)", [kind, name, position])
      ids.set(name, r.insertId)
    }
  }
  for (const p of seedProducts) {
    await db.execute("INSERT INTO products (category_id, name, image, body, mrp, price) VALUES (?, ?, ?, ?, ?, ?)", [
      ids.get(p.category),
      p.name,
      p.image,
      p.body ?? "",
      p.mrp ?? null,
      p.mrp ?? null,
    ])
  }
  await db.commit()
  console.log(`Added ${ids.size} categories and ${seedProducts.length} products.`)
}

try {
  const uri = process.env.DATABASE_URL || (await createDatabase())
  const db = await mysql.createConnection({ uri, multipleStatements: true })
  try {
    await db.query(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"))
    await upgrade(db)
    await fill(db)
    if (process.argv.includes("--reset-login")) {
      await db.query("DELETE FROM admin_login")
      console.log("Admin login is back to ADMIN_PHONE and ADMIN_PASSWORD in .env.local.")
    }
  } finally {
    await db.end()
  }
  console.log("Done. Open /admin on the website.")
} catch (e) {
  console.error(`Setup failed: ${e.message || e.code}`)
  process.exitCode = 1
}
