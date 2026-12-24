"use client"

import { startTransition, useActionState } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Paper from "@mui/material/Paper"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { login } from "@/app/admin/actions"

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null)
  return (
    <Paper
      component="form"
      elevation={3}
      onSubmit={(e) => {
        // Not `action={action}`: React would clear the number after a wrong password.
        e.preventDefault()
        const data = new FormData(e.currentTarget as HTMLFormElement)
        startTransition(() => action(data))
      }}
      sx={{ width: "100%", maxWidth: 400, p: 4, display: "grid", gap: 2.5 }}
    >
      <Box>
        <Typography variant="h4" component="h1">
          Vayar
          <Box component="span" sx={{ color: "#F5650F" }}>
            .in
          </Box>
        </Typography>
        <Typography color="textSecondary">Log in to the admin panel</Typography>
      </Box>
      <TextField
        label="Mobile number"
        name="phone"
        type="tel"
        required
        autoFocus
        autoComplete="username"
        slotProps={{ htmlInput: { inputMode: "tel", maxLength: 16 } }}
      />
      <TextField label="Password" name="password" type="password" required autoComplete="current-password" />
      {state && <Alert severity="error">{state.error}</Alert>}
      <Button type="submit" variant="contained" size="large" loading={pending}>
        Log in
      </Button>
    </Paper>
  )
}
