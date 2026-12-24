import mysql, { type Pool } from "mysql2/promise"

export const databaseConfigured = () => Boolean(process.env.DATABASE_URL)

// Kept on globalThis so dev reloads reuse the pool instead of piling up connections.
const store = globalThis as typeof globalThis & { vayarDb?: Pool }

export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set. Run: npm run db:setup")
  return (store.vayarDb ??= mysql.createPool({ uri: process.env.DATABASE_URL, connectionLimit: 5 }))
}
