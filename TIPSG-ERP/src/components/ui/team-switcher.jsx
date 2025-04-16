"use client"

import * as React from "react"
import { Users, X } from "lucide-react"

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "./sidebar"

export function TeamSwitcher({ teams }) {
  const { isMobile } = useSidebar()
  const [activeTeam, setActiveTeam] = React.useState(teams[0])
  const { toggleSidebar } = useSidebar();
  if (!activeTeam) {
    return null
  }

  const Logo = activeTeam.logo || Users

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground mt-1"
        >
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <a href={activeTeam.url}>
              <Logo className="size-4" />
            </a>
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <a href={activeTeam.url}>
              <span className="truncate font-semibold text-lg">
                {activeTeam.name}
              </span>
            </a>
          </div>
          {/* Close Button (Only for Small Screens) */}
          <button
            onClick={() => toggleSidebar(false)}
            className="block sm:hidden p-2 z-50 h-10 w-10 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
