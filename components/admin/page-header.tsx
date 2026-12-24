import type { ReactNode } from "react"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"

export default function PageHeader({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <Box
      component="header"
      sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", justifyContent: "space-between", mb: 3 }}
    >
      <Box>
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        {text && <Typography color="textSecondary">{text}</Typography>}
      </Box>
      {children}
    </Box>
  )
}
