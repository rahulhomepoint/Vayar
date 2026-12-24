"use client"

import type { ReactNode } from "react"
import CssBaseline from "@mui/material/CssBaseline"
import { createTheme, ThemeProvider } from "@mui/material/styles"

const heading = { fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700 }

const theme = createTheme({
  palette: {
    primary: { main: "#C2410C" },
    background: { default: "#F4F2EE" },
    text: { primary: "#141519" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "var(--font-inter), sans-serif",
    h4: { ...heading, fontSize: "1.75rem" },
    h5: heading,
    h6: { ...heading, fontSize: "1.1rem" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiPaper: { styleOverrides: { outlined: { borderColor: "#E4DFD7" } } },
    MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: "#fff" } } },
    MuiTooltip: { defaultProps: { arrow: true } },
  },
})

export default function AdminTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
