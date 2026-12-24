// "/product/5-oil-channel-kutchina-vogue". Only the number finds the product, so old links
// keep working after a rename; the product page sends them to the current address.
export function productPath({ id, name }: { id: number; name: string }) {
  const words = name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return `/product/${id}${words && `-${words}`}`
}
