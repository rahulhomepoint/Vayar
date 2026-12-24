import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Scroll a horizontal row by one card; past either end, wrap to the other.
export function stepByCard(row: HTMLElement | null, dir: 1 | -1) {
  if (!row) return
  const card = row.firstElementChild as HTMLElement | null
  const by = card ? card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0") : row.clientWidth
  const max = row.scrollWidth - row.clientWidth - 2
  if (dir === 1 && row.scrollLeft >= max) row.scrollTo({ left: 0, behavior: "smooth" })
  else if (dir === -1 && row.scrollLeft <= 2) row.scrollTo({ left: row.scrollWidth, behavior: "smooth" })
  else row.scrollBy({ left: dir * by, behavior: "smooth" })
}
