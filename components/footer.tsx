import Link from "next/link"
import { Logo } from "@/components/navbar"

const links = [
  { label: "Shop", href: "/products" },
  { label: "Support", href: "/contact" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-soft">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5 px-5 py-6 sm:flex-row sm:justify-between sm:px-8 lg:px-12">
        <Logo className="text-[28px]" />
        <nav className="flex flex-wrap justify-center gap-8 sm:gap-11">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-[17px] text-white/90 hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
