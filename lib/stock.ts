// A product's stock is a count, or null when it is not counted: then it can always be ordered.
type Stocked = { stock: number | null }

export const LOW_STOCK = 5

export const outOfStock = ({ stock }: Stocked) => stock === 0
export const lowStock = ({ stock }: Stocked) => stock !== null && stock > 0 && stock <= LOW_STOCK
