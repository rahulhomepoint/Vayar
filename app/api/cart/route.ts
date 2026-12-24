import { getProducts } from "@/lib/catalogue"

// Current details of the products in a customer's cart.
export async function GET(request: Request) {
  const ids = (new URL(request.url).searchParams.get("ids") ?? "").split(",").map(Number)
  if (ids.length > 200 || ids.some((id) => !Number.isInteger(id) || id < 1)) {
    return Response.json({ error: "Bad ids" }, { status: 400 })
  }
  return Response.json(await getProducts(ids), { headers: { "Cache-Control": "no-store" } })
}
