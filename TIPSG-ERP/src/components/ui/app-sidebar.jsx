"use client"

import * as React from "react"
import {
  BookOpen,
  BookOpenCheck,
  Bot,
  CalendarClock,
  FileText,
  GalleryVerticalEnd,
  GraduationCap,
  LayoutDashboard,
  MessageCircleQuestion,
  Network,
  Settings2,
  SquareTerminal,
  UserPlus,
  Users,
 
} from "lucide-react"

import { NavMain } from "./nav-main"
import { NavUser } from "./nav-user"
import { TeamSwitcher } from "./team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "./sidebar"

// This is sample data.
const data = {
  user: {
    name: "NK YADAV",
    email: "admin tipsg-jaipur 2025",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "TIPS-G ERP",
      url: "/dashboard",
      logo: GalleryVerticalEnd,
    }
  ],
  navMain: [
    {
      title: "Students",
      url: "/Students",
      isActive: true,
      icon: GraduationCap, // something education-themed
      items: [
        {
          title: "Admission",
          icon: UserPlus,
          url: "/Admission",
        },
        {
          title: "Invoice-List",
          icon: FileText,
          url: "/Invoice-List",
        },
        {
          title: "Payment Schedule",
          icon: CalendarClock,
          url: "/Payment Schedule",
        },
      ],
    },
    {
      title: "Inquiries",
      url: "#",
      icon: LayoutDashboard, // general dashboard icon
      items: [
        {
          title: "Inquiries Dashboard",
          icon: MessageCircleQuestion, // inquiry/question type
          url: "/Inquiries-Dashboard",
        },
        {
          title: "ICC HUB Inquiries",
          icon: MessageCircleQuestion, // inquiry/question type
          url: "/ICC-HUB-Inquiries",
        },
        {
          title: "RNS Inquiries Dashboard",
          icon: Network, // network or communication style icon
          url: "/RNS-Inquiries-Dashboard",
        },
        {
          title: "Edvice Mahakumbh Dashboard",
          icon: BookOpenCheck, // educational + status themed
          url: "/Edvice-Mahakumbh-Dashboard",
        },
        {
          title: "TIPSG TTRE Inquiries Dashboard",
          icon: Users, // group/team focused icon
          url: "/TIPSG-TTRE-Inquiries-Dashboard",
        },
      ],
    },

  ],
 
}

export function AppSidebar({ ...props }) {

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
