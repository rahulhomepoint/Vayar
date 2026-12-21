// Spare parts catalogue. Each image lives at /images/parts/<slug>.webp
// (square, white background, with the part's label printed on the photo).

export const partCategories = [
  "Motors",
  "Blowers",
  "Lights & covers",
  "Oil collectors & cups",
  "Oil channels",
  "Pipes & fittings",
  "Electricals",
  "Filters & locks",
] as const

export type PartCategory = (typeof partCategories)[number]

export type Part = { slug: string; name: string; category: PartCategory }

const list: [string, string, PartCategory][] = [
  // Motors
  ["24-copper-motor-2-speed-4-wire-with-hole", "24# Copper Motor – 2-Speed, 4-Wire with Hole", "Motors"],
  ["28-concealed-copper-motor-3-or-4-speed", "28# Concealed Copper Motor – 3 or 4-Speed", "Motors"],
  ["28-concealed-copper-motor-3-speed", "28# Concealed Copper Motor – 3-Speed", "Motors"],
  ["28-copper-cancelled-2-speed-motor", "28# Copper Cancelled 2-Speed Motor", "Motors"],
  ["28-copper-motor-3-speed-with-hole", "28# Copper Motor – 3-Speed with Hole", "Motors"],
  ["bhoge-motor-3-wire", "Bhoge Motor 3-Wire", "Motors"],
  ["hood-motor-6-wire", "Hood Motor 6-Wire", "Motors"],
  ["slim-hood-motor-l-r", "Slim Hood Motor L/R", "Motors"],
  ["slim-hood-aluminium-body-copper-motor", "Slim Hood Aluminium Body Copper Motor", "Motors"],
  // Blowers
  ["aluminium-blower-16-blade", "Aluminium Blower – 16-Blade", "Blowers"],
  ["bhoge-aluminium-blower-12-inch", "Bhoge Aluminium Blower 12-Inch", "Blowers"],
  ["hood-3-5-inch-blower", "Hood 3.5-Inch Blower", "Blowers"],
  ["hood-4-inch-blower", "Hood 4-Inch Blower", "Blowers"],
  ["kitchen-queen-metal-blower-217mm-x-70mm", "Kitchen Queen Metal Blower 217 × 70 mm", "Blowers"],
  ["slim-hood-metal-blower-220mm-x-60mm", "Slim Hood Metal Blower 220 × 60 mm", "Blowers"],
  // Lights & covers
  ["4in-hood-bati", "4″ Hood Bati", "Lights & covers"],
  ["4in-hood-bati-nylon", "4″ Hood Bati Nylon", "Lights & covers"],
  ["10in-hood-bati", "10″ Hood Bati", "Lights & covers"],
  ["10in-hood-bati-nylon", "10″ Hood Bati Nylon", "Lights & covers"],
  ["florentine-astor-bati", "Florentine / Astor Bati", "Lights & covers"],
  ["push-bati", "Push Bati", "Lights & covers"],
  ["screw-bati", "Screw Bati", "Lights & covers"],
  ["stanza-bati", "Stanza Bati", "Lights & covers"],
  ["velva-bati", "Velva Bati", "Lights & covers"],
  ["vogue-bati", "Vogue Bati", "Lights & covers"],
  ["normal-light-cover", "Normal Light Cover", "Lights & covers"],
  ["vogue-light-cover", "Vogue Light Cover", "Lights & covers"],
  // Oil collectors & cups
  ["16in-oil-collector-ss", "16″ Oil Collector – SS", "Oil collectors & cups"],
  ["16in-oil-collector-transparent", "16″ Oil Collector – Transparent", "Oil collectors & cups"],
  ["24in-oil-collector-silver", "24″ Oil Collector – Silver", "Oil collectors & cups"],
  ["opul-oil-collector-breakable", "Opul Oil Collector – Breakable", "Oil collectors & cups"],
  ["opul-oil-collector-un-breakable", "Opul Oil Collector – Unbreakable", "Oil collectors & cups"],
  ["smartech-oil-collector", "Smartech Oil Collector", "Oil collectors & cups"],
  ["hood-4-inch-oil-cup", "Hood 4-Inch Oil Cup", "Oil collectors & cups"],
  ["hood-6-inch-ss-oil-cup", "Hood 6-Inch SS Oil Cup", "Oil collectors & cups"],
  ["push-oil-cup", "Push Oil Cup", "Oil collectors & cups"],
  ["slim-hood-24-inch-ss-long-cup", "Slim Hood 24-Inch SS Long Cup", "Oil collectors & cups"],
  ["slim-hood-ss-oil-cup-thread-type-01", "Slim Hood SS Oil Cup – Thread Type 01", "Oil collectors & cups"],
  ["slim-hood-ss-oil-cup-thread-type-02", "Slim Hood SS Oil Cup – Thread Type 02", "Oil collectors & cups"],
  // Oil channels
  ["oil-channel-electrical-vogue", "Oil Channel – Electrical Vogue", "Oil channels"],
  ["oil-channel-fluctuating-vogue", "Oil Channel – Fluctuating Vogue", "Oil channels"],
  ["oil-channel-hub-vogue", "Oil Channel – Hub Vogue", "Oil channels"],
  ["oil-channel-selector", "Oil Channel Selector", "Oil channels"],
  ["oil-channel-starter-ta-flange-2", "Oil Channel Starter TA Flange 2", "Oil channels"],
  ["oil-channel-valve-a", "Oil Channel Valve A", "Oil channels"],
  // Pipes & fittings
  ["arc-l-pipe", "Arc L Pipe", "Pipes & fittings"],
  ["grip-l-pipe", "Grip L Pipe", "Pipes & fittings"],
  ["stanza-l-pipe", "Stanza L Pipe", "Pipes & fittings"],
  ["vogue-l-pipe", "Vogue L Pipe", "Pipes & fittings"],
  ["opull-i-pipe", "Opull I Pipe", "Pipes & fittings"],
  ["smartech-i-pipe", "Smartech I Pipe", "Pipes & fittings"],
  ["hood-pipe-adopter", "Hood Pipe Adopter", "Pipes & fittings"],
  ["slim-hood-pipe-adopter", "Slim Hood Pipe Adopter", "Pipes & fittings"],
  ["arc-cap", "Arc Cap", "Pipes & fittings"],
  ["black-pvc-cap", "Black PVC Cap", "Pipes & fittings"],
  ["arc-rubber-gasket", "Arc Rubber Gasket", "Pipes & fittings"],
  ["6in-metal-strap", "6″ Metal Strap", "Pipes & fittings"],
  ["smartech-clump", "Smartech Clump", "Pipes & fittings"],
  // Electricals
  ["hood-capacitor-4-uf", "Hood Capacitor 4 µF", "Electricals"],
  ["hood-capacitor-6-uf", "Hood Capacitor 6 µF", "Electricals"],
  ["slim-hood-capacitor-1-5-uf", "Slim Hood Capacitor 1.5 µF", "Electricals"],
  ["slim-hood-5-point-switch", "Slim Hood 5-Point Switch", "Electricals"],
  // Filters & locks
  ["slim-hood-zali-lock-type", "Slim Hood Zali – Lock Type", "Filters & locks"],
  ["slim-hood-zali-push-type", "Slim Hood Zali – Push Type", "Filters & locks"],
  ["knob-latch-lock", "Knob Latch Lock", "Filters & locks"],
]

export const parts: Part[] = list.map(([slug, name, category]) => ({ slug, name, category }))

export const partImage = (slug: string) => `/images/parts/${slug}.webp`
