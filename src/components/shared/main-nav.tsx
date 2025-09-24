'use client'

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
    LayoutDashboard,
    BookText,
    ClipboardCheck,
    FlaskConical,
    Trophy,
    Store,
    UserCircle,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/vocabulary", icon: BookText, label: "Vocabulary" },
  { href: "/tests", icon: ClipboardCheck, label: "Tests" },
  { href: "/proficiency-test", icon: FlaskConical, label: "Proficiency Test" },
  { href: "/competition", icon: Trophy, label: "Competition" },
  { href: "/store", icon: Store, label: "Store" },
  { href: "/profile", icon: UserCircle, label: "Profile" },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}
