"use client"

import { CircleCheck } from "lucide-react"
import SpamTrap from "@/components/spam-trap"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useMessageForm } from "@/hooks/use-message-form"

const labelClass = "block text-sm font-medium text-gray-700 mb-2"

export default function ContactForm() {
  const { sent, error, pending, onSubmit } = useMessageForm("contact")

  if (sent) {
    return (
      <div className="py-10 text-center" role="status">
        <CircleCheck className="mx-auto h-14 w-14 text-red-600" strokeWidth={1.5} />
        <p className="mt-4 text-xl font-semibold text-gray-900">Thank you! Your message has been sent.</p>
        <p className="mt-2 text-gray-600">We will get back to you soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className={labelClass}>
          Full Name *
        </label>
        <Input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Enter your full name" />
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>
          Email Address *
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={150}
          autoComplete="email"
          placeholder="Enter your email address"
        />
      </div>
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone Number
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          maxLength={20}
          autoComplete="tel"
          placeholder="Enter your phone number"
        />
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          Message *
        </label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={3000}
          rows={6}
          placeholder="Tell us about your requirements..."
        />
      </div>
      <SpamTrap />
      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full bg-red-600 hover:bg-red-700">
        {pending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  )
}
