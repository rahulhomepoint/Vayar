"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import AppBar from "@mui/material/AppBar"
import Box from "@mui/material/Box"
import Chip from "@mui/material/Chip"
import Drawer from "@mui/material/Drawer"
import IconButton from "@mui/material/IconButton"
import List from "@mui/material/List"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import { ExternalLink, LayoutDashboard, LogOut, Menu, PackageCheck, Tags, UserRound, Wind, Wrench } from "lucide-react"
import { logout } from "@/app/admin/actions"
import PageFade from "@/components/page-fade"

const WIDTH = 240

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: PackageCheck },
  { href: "/admin/chimneys", label: "Chimneys", icon: Wind },
  { href: "/admin/parts", label: "Spare parts", icon: Wrench },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/profile", label: "Profile", icon: UserRound },
]

// The dashboard address starts every other one, so it has to match exactly.
const isOpen = (path: string, href: string) => (href === "/admin" ? path === href : path.startsWith(href))

const itemStyle = {
  mx: 1,
  borderRadius: 1,
  "&.Mui-selected, &.Mui-selected:hover": { bgcolor: "primary.main" },
  "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
}
const iconStyle = { color: "inherit", minWidth: 40 }

// Side menu on desktop; on phones it opens from the menu button.
export default function AdminFrame({ newOrders, children }: { newOrders: number; children: ReactNode }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)

  const menu = (
    <Box component="nav" aria-label="Admin" sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Toolbar>
        <Typography variant="h6" component="span">
          Vayar
          <Box component="span" sx={{ color: "#F5650F" }}>
            .in
          </Box>{" "}
          Admin
        </Typography>
      </Toolbar>
      <List sx={{ flex: 1, display: "grid", alignContent: "start", gap: 0.5 }}>
        {links.map(({ href, label, icon: Icon }) => {
          const selected = isOpen(path, href)
          return (
            <ListItemButton
              key={href}
              component={Link}
              href={href}
              selected={selected}
              aria-current={selected ? "page" : undefined}
              onClick={() => setOpen(false)}
              sx={itemStyle}
            >
              <ListItemIcon sx={iconStyle}>
                <Icon size={20} />
              </ListItemIcon>
              <ListItemText primary={label} />
              {href === "/admin/orders" && newOrders > 0 && (
                <Chip
                  label={`${newOrders} new`}
                  size="small"
                  sx={{ bgcolor: "#fff", color: "#141519", fontWeight: 600 }}
                />
              )}
            </ListItemButton>
          )
        })}
      </List>
      <List>
        <ListItemButton component="a" href="/" target="_blank" sx={itemStyle}>
          <ListItemIcon sx={iconStyle}>
            <ExternalLink size={20} />
          </ListItemIcon>
          <ListItemText primary="View website" />
        </ListItemButton>
        <form action={logout}>
          <ListItemButton component="button" type="submit" sx={{ ...itemStyle, width: "calc(100% - 16px)" }}>
            <ListItemIcon sx={iconStyle}>
              <LogOut size={20} />
            </ListItemIcon>
            <ListItemText primary="Log out" />
          </ListItemButton>
        </form>
      </List>
    </Box>
  )

  const paper = { sx: { width: WIDTH, bgcolor: "#221D19", color: "#fff", border: 0 } }

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed" elevation={0} sx={{ display: { md: "none" }, bgcolor: "#221D19", color: "#fff" }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" aria-label="Open menu" onClick={() => setOpen(true)} sx={{ mr: 1 }}>
            <Menu />
          </IconButton>
          <Typography variant="h6" component="span">
            {links.find((l) => isOpen(path, l.href))?.label ?? "Admin"}
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer open={open} onClose={() => setOpen(false)} slotProps={{ paper }} sx={{ display: { md: "none" } }}>
        {menu}
      </Drawer>
      <Drawer
        variant="permanent"
        slotProps={{ paper }}
        sx={{ display: { xs: "none", md: "block" }, width: WIDTH, flexShrink: 0 }}
      >
        {menu}
      </Drawer>
      <Box component="main" sx={{ flex: 1, minWidth: 0, px: { xs: 2, md: 4 }, pt: { xs: 11, md: 4 }, pb: 6 }}>
        <Box sx={{ maxWidth: 1100, mx: "auto" }}>
          <PageFade>{children}</PageFade>
        </Box>
      </Box>
    </Box>
  )
}
