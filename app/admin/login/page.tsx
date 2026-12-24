import { redirect } from "next/navigation"
import Box from "@mui/material/Box"
import LoginForm from "@/components/admin/login-form"
import { isAdmin } from "@/lib/admin-auth"

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin")
  return (
    <Box component="main" sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 2 }}>
      <LoginForm />
    </Box>
  )
}
