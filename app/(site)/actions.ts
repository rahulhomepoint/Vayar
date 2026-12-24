"use server"

import { email as shopEmail, phoneText } from "@/lib/contact"
import { mailConfigured, mailToShop } from "@/lib/mail"

export type MessageKind = "contact" | "enquiry" | "quote"
export type MessageState = { error: string } | { sent: true } | null

// Across all visitors and forms, so that a flood of messages cannot fill the inbox.
const WINDOW_MS = 60 * 60 * 1000
const MAX_MESSAGES = 30
let sentTimes: number[] = []

const instead = `Please call us on ${phoneText} or write to ${shopEmail}.`

const subjects: Record<MessageKind, string> = {
  contact: "Website message",
  enquiry: "Product enquiry",
  quote: "Quote request",
}

// Emails the contact form, the "Enquire now" popup or the home page quote form to the shop.
export async function sendMessage(kind: MessageKind, _state: MessageState, form: FormData): Promise<MessageState> {
  if (!Object.hasOwn(subjects, kind)) return { error: "Please reload the page and try again." }
  const text = (name: string) => String(form.get(name) ?? "").trim()
  const line = (name: string) => text(name).replace(/\s+/g, " ")

  // Visitors never see this field; only spam programs fill it in.
  if (text("website")) return { sent: true }

  const name = line("name")
  if (!name || name.length > 100) return { error: "Enter your full name." }

  const email = text("email")
  const emailOk = email.length <= 150 && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
  // The popup needs a mobile number instead, so there the email may be empty.
  if (!emailOk && (email || kind !== "enquiry")) return { error: "Check your email address." }

  const phone = line("phone")
  if (kind === "enquiry" && !/^(\+91 ?)?[6-9]\d{9}$/.test(phone)) {
    return { error: "Enter a 10-digit Indian mobile number." }
  }
  if (phone && !/^[+\d][\d ()-]{5,19}$/.test(phone)) return { error: "Check your phone number." }

  const product = line("product")
  if (product.length > 200 || (kind === "enquiry" && !product)) return { error: "Select a product." }
  const kitchenSize = line("kitchenSize")
  if (kitchenSize.length > 100 || (kind === "quote" && !kitchenSize)) return { error: "Select your kitchen size." }
  const need = line("need")
  if (need.length > 100) return { error: "Select your requirement." }
  const message = text("message")
  if (message.length > 3000 || (kind === "contact" && !message)) {
    return { error: "Enter your message, up to 3000 letters." }
  }

  if (!mailConfigured()) {
    console.error("Website forms: SMTP_HOST, SMTP_USER or SMTP_PASSWORD is missing in .env.local")
    return { error: `Your message could not be sent. ${instead}` }
  }
  sentTimes = sentTimes.filter((t) => t > Date.now() - WINDOW_MS)
  if (sentTimes.length >= MAX_MESSAGES) return { error: `We are getting too many messages right now. ${instead}` }
  sentTimes.push(Date.now())

  const details = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Product", product],
    ["Kitchen size", kitchenSize],
    ["Needs", need],
  ]
  const lines = details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)
  try {
    await mailToShop(
      `${subjects[kind]} from ${name}`,
      `${lines.join("\n")}\n${message ? `\n${message}\n` : ""}`,
      email ? { name, address: email } : undefined,
    )
  } catch (error) {
    console.error("Website forms: the email could not be sent", error)
    return { error: `Your message could not be sent. ${instead}` }
  }
  return { sent: true }
}
