import type { Kind } from "@/lib/catalogue"

type Section = { kind: Kind; path: string; title: string; one: string }

// The two product lists in the admin panel, by URL segment.
export const sections: { [segment: string]: Section } = {
  chimneys: { kind: "chimney", path: "/admin/chimneys", title: "Chimneys", one: "chimney" },
  parts: { kind: "part", path: "/admin/parts", title: "Spare parts", one: "spare part" },
}
