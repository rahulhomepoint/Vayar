"use client"

import Box from "@mui/material/Box"
import CircularProgress from "@mui/material/CircularProgress"
import Fade from "@mui/material/Fade"
import LinearProgress from "@mui/material/LinearProgress"
import Paper from "@mui/material/Paper"
import { usePageLoading } from "@/hooks/use-page-loading"

// Shows that a clicked admin page is loading: a bar at the top at once, and a
// spinner if it takes longer than a moment.
export default function AdminLoader() {
  const loading = usePageLoading()
  return (
    <Box role="status" sx={{ position: "fixed", inset: 0, zIndex: "tooltip", pointerEvents: "none" }}>
      {loading && (
        <>
          <LinearProgress aria-label="Loading" />
          <Fade in appear style={{ transitionDelay: "350ms" }}>
            <Paper
              elevation={6}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                m: "-32px",
                width: 64,
                height: 64,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
              }}
            >
              <CircularProgress size={40} aria-hidden />
            </Paper>
          </Fade>
        </>
      )}
    </Box>
  )
}
