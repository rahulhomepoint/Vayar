import { notFound } from "next/navigation"
import Button from "@mui/material/Button"
import { Plus } from "lucide-react"
import Link from "@/components/admin/admin-link"
import PageHeader from "@/components/admin/page-header"
import ProductList, { type View } from "@/components/admin/product-list"
import Toast from "@/components/admin/toast"
import { requireAdmin } from "@/lib/admin-auth"
import { sections } from "@/lib/admin-sections"
import { listCategories, listProducts } from "@/lib/catalogue"
import { databaseConfigured } from "@/lib/db"

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ kind: string }>
  searchParams: Promise<{ show?: string; done?: string; id?: string }>
}) {
  await requireAdmin()
  const section = sections[(await params).kind]
  if (!section) notFound()
  if (!databaseConfigured()) return null

  const { show = "", done, id } = await searchParams
  const [categories, products] = await Promise.all([
    listCategories(section.kind),
    listProducts(section.kind, { withHidden: true }),
  ])
  const hidden = products.filter((p) => p.hidden).length
  const savedHidden = products.some((p) => p.hidden && String(p.id) === id)
  const view = (["low", "out", "unpriced", "hidden"].includes(show) ? show : "all") as View

  return (
    <>
      <PageHeader
        title={section.title}
        text={`${products.length - hidden} on the website${hidden ? `, ${hidden} hidden` : ""}`}
      >
        <Button component={Link} href={`${section.path}/new`} variant="contained" startIcon={<Plus size={20} />}>
          Add {section.one}
        </Button>
      </PageHeader>
      <ProductList
        key={`${section.kind}-${view}`}
        kind={section.kind}
        path={section.path}
        one={section.one}
        products={products}
        categories={categories}
        initialView={view}
      />
      {done && (
        <Toast
          key={`${done}-${id}`}
          message={
            done === "deleted"
              ? "Deleted from the website."
              : savedHidden
                ? "Saved. It is still hidden from the website."
                : "Saved. It is live on the website."
          }
        />
      )}
    </>
  )
}
