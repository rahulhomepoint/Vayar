"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from "lucide-react"

const menus: { label: string; items: { label: string; href: string; enquire?: string }[] }[] = [
  {
    label: "Chimneys",
    items: [
      { label: "All chimneys", href: "/#featured" },
      { label: "Wall-mounted", href: "/#featured" },
      { label: "Curved glass", href: "/#featured" },
      { label: "Auto-clean", href: "/#featured" },
    ],
  },
  {
    label: "Custom fabrication",
    items: [
      { label: "Pipe systems", href: "/contact", enquire: "Pipe systems" },
      { label: "Ducting & ventilation", href: "/contact", enquire: "Pipe systems" },
      { label: "Get a custom quote", href: "/contact", enquire: "Custom fabrication" },
    ],
  },
]

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`font-heading font-bold tracking-tight text-white ${className}`}>
      Vayar<span className="text-brand">.in</span>
    </Link>
  )
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-ink-warm/95 backdrop-blur supports-[backdrop-filter]:bg-ink-warm/80">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center px-5 sm:px-8 lg:px-12">
        <Logo className="text-[28px] sm:text-[34px]" />

        <span className="mx-8 hidden h-7 w-px bg-white/20 md:block" aria-hidden />

        <div className="hidden items-center gap-12 md:flex">
          {menus.map((menu) => (
            <div key={menu.label} className="group relative">
              <button className="flex items-center gap-2 py-6 text-[17px] text-white/90 transition-colors hover:text-white">
                {menu.label}
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full min-w-56 translate-y-1 rounded-lg border border-white/10 bg-ink-soft p-2 opacity-0 shadow-xl transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {menu.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                  data-enquire={item.enquire}
                    className="block rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-brand"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/parts" className="py-6 text-[17px] text-white/90 transition-colors hover:text-brand">
            Spare parts
          </Link>
          <Link href="/contact" className="py-6 text-[17px] text-white/90 transition-colors hover:text-brand">
            Contact us
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-5 text-white sm:gap-8">
          <Link href="/#featured" aria-label="Search products" className="hover:text-brand">
            <Search className="h-6 w-6" />
          </Link>
          <Link href="/contact" aria-label="Account" className="hidden hover:text-brand sm:block">
            <User className="h-6 w-6" />
          </Link>
          <Link href="/#featured" aria-label="Cart" className="hover:text-brand">
            <ShoppingCart className="h-6 w-6" />
          </Link>
          <button
            className="md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-white/10 px-5 pb-6 md:hidden">
          {menus.map((menu) => (
            <div key={menu.label} className="pt-4">
              <p className="mb-2 text-xs uppercase tracking-widest text-white/50">{menu.label}</p>
              {menu.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  data-enquire={item.enquire}
                  className="block py-2 text-white/90 hover:text-brand"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/parts"
            className="mt-4 block border-t border-white/10 pt-4 text-white/90 hover:text-brand"
            onClick={() => setIsMenuOpen(false)}
          >
            Spare parts
          </Link>
          <Link
            href="/contact"
            className="mt-3 block text-white/90 hover:text-brand"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact us
          </Link>
        </div>
      )}
    </nav>
  )
}
