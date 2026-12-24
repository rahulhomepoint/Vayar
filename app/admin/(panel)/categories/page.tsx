import Box from "@mui/material/Box"
import List from "@mui/material/List"
import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"
import { AddCategory, CategoryRow } from "@/components/admin/category-forms"
import PageHeader from "@/components/admin/page-header"
import { requireAdmin } from "@/lib/admin-auth"
import { sections } from "@/lib/admin-sections"
import { listCategories } from "@/lib/catalogue"
import { databaseConfigured } from "@/lib/db"

export default async function CategoriesPage() {
  await requireAdmin()
  if (!databaseConfigured()) return null
  const groups = await Promise.all(
    Object.values(sections).map(async (s) => ({ ...s, categories: await listCategories(s.kind) })),
  )

  return (
    <>
      <PageHeader
        title="Categories"
        text="The website shows them in this order. A category with no products stays hidden on the website."
      />
      <Box sx={{ display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { lg: "1fr 1fr" } }}>
        {groups.map(({ kind, title, categories }) => (
          <Paper key={kind} component="section" variant="outlined">
            <Typography variant="h6" component="h2" sx={{ px: 2, pt: 2 }}>
              {title}
            </Typography>
            <List>
              {categories.map((c, i) => (
                <CategoryRow
                  key={`${c.id}-${c.name}`}
                  category={{ id: c.id, kind, name: c.name, products: c.products }}
                  first={i === 0}
                  last={i === categories.length - 1}
                />
              ))}
            </List>
            <AddCategory kind={kind} />
          </Paper>
        ))}
      </Box>
    </>
  )
}
