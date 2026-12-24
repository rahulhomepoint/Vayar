import PageHeader from "@/components/admin/page-header"
import ProfileForm from "@/components/admin/profile-form"
import { adminPhone, requireAdmin } from "@/lib/admin-auth"
import { databaseConfigured } from "@/lib/db"

export default async function ProfilePage() {
  await requireAdmin()
  if (!databaseConfigured()) return null
  return (
    <>
      <PageHeader title="Profile" text="The mobile number and password you log in to this admin panel with." />
      <ProfileForm phone={await adminPhone()} />
    </>
  )
}
