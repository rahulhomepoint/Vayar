// Spare parts catalogue. Each image lives at /images/parts/<slug>.webp
// (square, white background, no text on the photo).

// Display order: the filter buttons, the "All parts" grid and the home slider all follow it.
export const partCategories = [
  "Oil channels",
  "Oil collectors & cups",
  "Pipes & fittings",
  "Lights & covers",
  "Filters & locks",
  "Blowers",
  "Electricals",
] as const

export type PartCategory = (typeof partCategories)[number]

export type Part = { slug: string; name: string; category: PartCategory }

const list: [string, string, PartCategory][] = [
  // Oil channels
  ["oil-channel-kutchina-vogue", "Oil Channel – Kutchina Vogue", "Oil channels"],
  ["oil-channel-non-brand-vogue", "Oil Channel – Non-Brand Vogue", "Oil channels"],
  ["oil-channel-sleek", "Oil Channel – Sleek", "Oil channels"],
  ["oil-channel-stanza-smartech", "Oil Channel – Stanza / Smartech", "Oil channels"],
  ["oil-channel-velva-v", "Oil Channel – Velva V", "Oil channels"],
  // Oil collectors & cups
  ["smartech-oil-collector", "Smartech Oil Collector", "Oil collectors & cups"],
  ["opul-tray", "Opul Tray", "Oil collectors & cups"],
  ["10in-long-tray", "10″ Long Tray", "Oil collectors & cups"],
  ["10in-long-tray-nylon", "10″ Long Tray – Nylon", "Oil collectors & cups"],
  ["16in-long-tray-ss", "16″ Long Tray – SS", "Oil collectors & cups"],
  ["16in-long-tray-brown", "16″ Long Tray – Brown", "Oil collectors & cups"],
  ["16in-long-tray-transparent-type-1", "16″ Long Tray – Transparent, Type 1", "Oil collectors & cups"],
  ["16in-long-tray-transparent-type-2", "16″ Long Tray – Transparent, Type 2", "Oil collectors & cups"],
  ["24in-long-tray-silver", "24″ Long Tray – Silver", "Oil collectors & cups"],
  ["24in-long-tray-breakable", "24″ Long Tray – Breakable", "Oil collectors & cups"],
  ["4in-hood-bati", "4″ Hood Bati", "Oil collectors & cups"],
  ["4in-hood-bati-nylon", "4″ Hood Bati – Nylon", "Oil collectors & cups"],
  ["arc-bati", "Arc Bati", "Oil collectors & cups"],
  ["astor-florentine-bati", "Astor / Florentine Bati", "Oil collectors & cups"],
  ["push-bati-type-1", "Push Bati – Type 1", "Oil collectors & cups"],
  ["push-bati-type-2", "Push Bati – Type 2", "Oil collectors & cups"],
  ["screw-bati", "Screw Bati", "Oil collectors & cups"],
  ["stanza-bati", "Stanza Bati", "Oil collectors & cups"],
  ["velva-bati", "Velva Bati", "Oil collectors & cups"],
  ["vogue-bati", "Vogue Bati", "Oil collectors & cups"],
  ["slim-hood-ss-oil-cup-thread-type-01", "Slim Hood SS Oil Cup – Thread Type 01", "Oil collectors & cups"],
  ["slim-hood-ss-oil-cup-thread-type-02", "Slim Hood SS Oil Cup – Thread Type 02", "Oil collectors & cups"],
  // Pipes & fittings
  ["l-pipe-grip-i", "L Pipe – Grip I", "Pipes & fittings"],
  ["l-pipe-vogue-ii", "L Pipe – Vogue II", "Pipes & fittings"],
  ["l-pipe-smartech-iii", "L Pipe – Smartech III", "Pipes & fittings"],
  ["l-pipe-stanza-iv", "L Pipe – Stanza IV", "Pipes & fittings"],
  ["l-pipe-arc-v", "L Pipe – Arc V", "Pipes & fittings"],
  ["l-pipe-opul-vi", "L Pipe – Opul VI", "Pipes & fittings"],
  ["4in-cowl", "4″ Cowl", "Pipes & fittings"],
  ["5in-cowl", "5″ Cowl", "Pipes & fittings"],
  ["6in-heavy-cowl", "6″ Heavy Cowl", "Pipes & fittings"],
  ["reducer-6-5-4", "Reducer 6 × 5 × 4", "Pipes & fittings"],
  ["reducer-8-6", "Reducer 8 × 6", "Pipes & fittings"],
  ["adaptor-2-leg", "Adaptor – 2 Leg", "Pipes & fittings"],
  ["adaptor-3-leg", "Adaptor – 3 Leg", "Pipes & fittings"],
  ["6in-rubber-al-pipe-joiner", "6″ Rubber AL Pipe Joiner", "Pipes & fittings"],
  ["6in-gi-clamp", "6″ GI Clamp", "Pipes & fittings"],
  ["smartech-clamp", "Smartech Clamp", "Pipes & fittings"],
  ["arc-cap", "Arc Cap", "Pipes & fittings"],
  ["black-cap", "Black Cap", "Pipes & fittings"],
  ["vogue-i-washer", "Vogue I Washer", "Pipes & fittings"],
  // Lights & covers
  ["light-cover-normal", "Light Cover – Normal", "Lights & covers"],
  ["light-cover-vogue", "Light Cover – Vogue", "Lights & covers"],
  // Filters & locks
  ["vogue-net-jali", "Vogue Net / Jali", "Filters & locks"],
  ["slim-hood-jali-push-type", "Slim Hood Jali – Push Type", "Filters & locks"],
  ["vectra-side-lock-r-l", "Vectra Side Lock (R + L)", "Filters & locks"],
  ["knob-latch-lock", "Knob / Latch Lock", "Filters & locks"],
  // Blowers
  ["blower-90-mm", "Blower 90 mm", "Blowers"],
  ["blower-100-mm", "Blower 100 mm", "Blowers"],
  ["metal-blower", "Metal Blower", "Blowers"],
  ["aluminium-blower", "Aluminium Blower", "Blowers"],
  ["bhoge-aluminium-blower-12in", "Bhoge Aluminium Blower 12″", "Blowers"],
  ["slim-hood-metal-blower-220-60-mm", "Slim Hood Metal Blower 220 × 60 mm", "Blowers"],
  // Electricals
  ["smartech-switch-panel", "Smartech Switch Panel", "Electricals"],
]

export const parts: Part[] = list
  .map(([slug, name, category]) => ({ slug, name, category }))
  .sort((a, b) => partCategories.indexOf(a.category) - partCategories.indexOf(b.category))

export const partImage = (slug: string) => `/images/parts/${slug}.webp`
