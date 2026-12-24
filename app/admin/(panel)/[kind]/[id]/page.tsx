import { notFound } from "next/navigation"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import { ArrowLeft } from "lucide-react"
import Link from "@/components/admin/admin-link"
import PageHeader from "@/components/admin/page-header"
import ProductForm from "@/components/admin/product-form"
import { requireAdmin } from "@/lib/admin-auth"
import { sections } from "@/lib/admin-sections"
import { getProduct, listCategories } from "@/lib/catalogue"
import { databaseConfigured } from "@/lib/db"

export default async function EditProductPage({ params }: { params: Promise<{ kind: string; id: string }> }) {
  await requireAdmin()
  const { kind, id } = await params
  const section = sections[kind]
  if (!section) notFound()
  if (!databaseConfigured()) return null

  const product = id === "new" ? undefined : await getProduct(Number(id) || 0, { withHidden: true })
  if (id !== "new" && product?.kind !== section.kind) notFound()
  const categories = await listCategories(section.kind)

  return (
    <Box sx={{ maxWidth: 760 }}>
      <Button component={Link} href={section.path} size="small" startIcon={<ArrowLeft size={16} />} sx={{ mb: 1 }}>
        {section.title}
      </Button>
      <PageHeader title={product ? product.name : `Add ${section.one}`} />
      <ProductForm
        kind={section.kind}
        product={product}
        categories={categories.map(({ id, name }) => ({ id, name }))}
      />
    </Box>
  )
}
