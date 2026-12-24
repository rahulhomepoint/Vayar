import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"
import type { RowDataPacket } from "mysql2/promise"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"
import { databaseConfigured, db } from "@/lib/db"

// One admin login. It starts as ADMIN_PHONE and ADMIN_PASSWORD from .env.local. Once it is
// changed on the Profile page, the one in the database counts and those two lines do not.
// Every change signs everyone out, and so does changing ADMIN_SECRET.
// Forgotten password: npm run db:setup -- --reset-login goes back to .env.local.

const COOKIE = "vayar_admin"
const SESSION_SECONDS = 7 * 24 * 60 * 60

// `password` is a hash from hashPassword when `hashed`, else the plain one from .env.local.
type Login = { phone: string; password: string; hashed: boolean }

// Accepts "+91 98765 43210", "09876543210" and so on.
export const normalisePhone = (input: string) => input.replace(/\D/g, "").slice(-10)

const secret = () => {
  const value = process.env.ADMIN_SECRET ?? ""
  return value.length >= 32 ? value : null
}

async function readLogin(): Promise<Login | null> {
  if (databaseConfigured()) {
    const [rows] = await db().execute<RowDataPacket[]>("SELECT phone, password_hash FROM admin_login WHERE id = 1")
    if (rows[0]) return { phone: rows[0].phone, password: rows[0].password_hash, hashed: true }
  }
  const phone = normalisePhone(process.env.ADMIN_PHONE ?? "")
  const password = process.env.ADMIN_PASSWORD ?? ""
  return phone.length === 10 && password ? { phone, password, hashed: false } : null
}

// Read once per page, however many parts of the page ask.
const currentLogin = cache(readLogin)

export const adminConfigured = async () => secret() !== null && (await readLogin()) !== null

export const adminPhone = async () => (await currentLogin())?.phone ?? ""

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest())

const derive = promisify<string, string, number, Buffer>(scrypt)

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex")
  return `${salt}:${(await derive(password, salt, 32)).toString("hex")}`
}

async function passwordMatches(password: string, login: Login) {
  if (!login.hashed) return same(password, login.password)
  const [salt, hash] = login.password.split(":")
  return same((await derive(password, salt, 32)).toString("hex"), hash)
}

export async function checkPassword(password: string) {
  const login = await readLogin()
  return login !== null && (await passwordMatches(password, login))
}

export async function checkLogin(phone: string, password: string) {
  const login = await readLogin()
  if (!login) return false
  const passwordOk = await passwordMatches(password, login)
  return same(normalisePhone(phone), login.phone) && passwordOk
}

export async function saveLogin(phone: string, password: string) {
  await db().execute("REPLACE INTO admin_login (id, phone, password_hash) VALUES (1, ?, ?)", [
    phone,
    await hashPassword(password),
  ])
}

const sign = (expires: string, key: string, login: Login) =>
  createHmac("sha256", key).update(`${expires}:${login.phone}:${login.password}`).digest("hex")

export async function startSession() {
  const key = secret()
  const login = await readLogin()
  if (!key || !login) throw new Error("Admin login is not configured")
  const expires = String(Date.now() + SESSION_SECONDS * 1000)
  ;(await cookies()).set(COOKIE, `${expires}.${sign(expires, key, login)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  })
}

export async function endSession() {
  ;(await cookies()).delete(COOKIE)
}

export async function isAdmin() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".")
  const key = secret()
  if (!key || !expires || !signature || !(Number(expires) > Date.now())) return false
  const login = await currentLogin()
  return login !== null && same(signature, sign(expires, key, login))
}

// Every admin page and action calls this first.
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login")
}
