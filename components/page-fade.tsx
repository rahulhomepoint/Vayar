"use client"

import { useRef, type ReactNode } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { useFadeIn } from "@/hooks/use-fade-in"

// Fades the page content in after moving to another page.
export default function PageFade({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useFadeIn(box, `${usePathname()}?${useSearchParams()}`)
  return <div ref={box}>{children}</div>
}
