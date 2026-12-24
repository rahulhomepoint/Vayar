"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import IconButton from "@mui/material/IconButton"
import Tooltip from "@mui/material/Tooltip"

type Props = {
  // Shown on hover, for example "Edit".
  tip: string
  // Read by screen readers, for example "Edit Vayar Aurix".
  label: string
  color?: "default" | "primary" | "error"
  disabled?: boolean
  loading?: boolean
  children: ReactNode
} & ({ href: string; newTab?: boolean } | { onClick: () => void } | { submit: true })

// An icon-only button: a link, a click, or the submit button of its form.
export default function IconAction({ tip, label, color = "default", disabled, loading, children, ...does }: Props) {
  const look = { color, disabled, loading, "aria-label": label }
  return (
    <Tooltip title={tip}>
      {/* The span keeps the tooltip working while the button is disabled. */}
      <span>
        {"href" in does ? (
          // No prefetch: a list has two of these per row, over a hundred requests in all.
          <IconButton
            {...look}
            component={Link}
            href={does.href}
            prefetch={false}
            target={does.newTab ? "_blank" : undefined}
          >
            {children}
          </IconButton>
        ) : "submit" in does ? (
          <IconButton {...look} type="submit">
            {children}
          </IconButton>
        ) : (
          <IconButton {...look} onClick={does.onClick}>
            {children}
          </IconButton>
        )}
      </span>
    </Tooltip>
  )
}
