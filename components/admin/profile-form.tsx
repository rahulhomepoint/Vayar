"use client"

import { startTransition, useActionState, useEffect, useRef, useState } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Paper from "@mui/material/Paper"
import TextField from "@mui/material/TextField"
import { Save } from "lucide-react"
import { changeLogin } from "@/app/admin/actions"
import Toast from "@/components/admin/toast"
import { MIN_PASSWORD } from "@/lib/admin-password"

export default function ProfileForm({ phone }: { phone: string }) {
  const [state, action, pending] = useActionState(changeLogin, null)
  const [saves, setSaves] = useState(0)
  const passwords = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!state || !("saved" in state)) return
    setSaves((n) => n + 1)
    passwords.current?.querySelectorAll("input").forEach((i) => (i.value = ""))
  }, [state])

  return (
    <Paper
      component="form"
      variant="outlined"
      onSubmit={(e) => {
        // Not `action={action}`: React would clear the fields when the server returns an error.
        e.preventDefault()
        const data = new FormData(e.currentTarget as HTMLFormElement)
        startTransition(() => action(data))
      }}
      sx={{ maxWidth: 520, p: { xs: 2, sm: 3 }, display: "grid", gap: 2.5 }}
    >
      <TextField
        label="Mobile number"
        name="phone"
        type="tel"
        required
        defaultValue={phone}
        autoComplete="username"
        slotProps={{ htmlInput: { inputMode: "tel", maxLength: 16 } }}
      />
      <Box ref={passwords} sx={{ display: "grid", gap: 2.5 }}>
        <TextField
          label="New password"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          helperText={`At least ${MIN_PASSWORD} characters. Leave empty to keep the current one.`}
          slotProps={{ htmlInput: { maxLength: 200 } }}
        />
        <TextField
          label="New password again"
          name="repeatPassword"
          type="password"
          autoComplete="new-password"
          slotProps={{ htmlInput: { maxLength: 200 } }}
        />
        <TextField
          label="Current password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          helperText="Needed to save any change."
        />
      </Box>
      {state && "error" in state && <Alert severity="error">{state.error}</Alert>}
      <Box>
        <Button type="submit" variant="contained" startIcon={<Save size={18} />} loading={pending}>
          Save changes
        </Button>
      </Box>
      {saves > 0 && <Toast key={saves} message="Saved. Use the new login from now on." />}
    </Paper>
  )
}
