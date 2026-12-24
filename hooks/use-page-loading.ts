import { useEffect, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"

const GIVE_UP_MS = 15_000

// True from the click on a link until the address changes.
export function usePageLoading() {
  const address = `${usePathname()}?${useSearchParams()}`
  const [loading, setLoading] = useState(false)

  useEffect(() => setLoading(false), [address])

  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setLoading(false), GIVE_UP_MS)
    return () => clearTimeout(timer)
  }, [loading])

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]")
      // Enquiry links open a popup instead of a page.
      if (!link || link.target || link.closest("[data-enquire]") || link.origin !== location.origin) return
      if (link.pathname + link.search !== location.pathname + location.search) setLoading(true)
    }
    // Capture phase: also sees clicks that next/link handles itself.
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return loading
}
