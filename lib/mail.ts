import nodemailer from "nodemailer"
import { email } from "@/lib/contact"

// Sends mail through the account in SMTP_USER and SMTP_PASSWORD (see .env.local),
// over an encrypted connection on port 465.

export const mailConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD)

// A message from a website visitor to the shop's own inbox. The visitor's address goes in
// Reply-To when they gave one, so pressing Reply answers them.
export async function mailToShop(subject: string, text: string, replyTo?: { name: string; address: string }) {
  const user = process.env.SMTP_USER!
  await nodemailer
    .createTransport({
      host: process.env.SMTP_HOST,
      port: 465,
      secure: true,
      auth: { user, pass: process.env.SMTP_PASSWORD },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    })
    .sendMail({ from: { name: "Vayar.in website", address: user }, to: email, replyTo, subject, text })
}
