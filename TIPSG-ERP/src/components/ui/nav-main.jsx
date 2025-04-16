"use client"

import { BookOpenCheck, Boxes, Briefcase, ChevronRight, DownloadCloud, LayoutDashboard, LogIn, Settings, UploadCloud, UserCheck, UserCog, Users2, Wallet } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "./sidebar"

export function NavMain({ items }) {
  return (
    <SidebarGroup>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="ERP Dashboard">
            <a  href="/dashboard">
              <LayoutDashboard className="h-4 w-4" />
              <span className="font-semibold text-[17px]">ERP Dashboard</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' tooltip={item.title}>
                  {item.icon && <item.icon />}
                  <span className="font-semibold  text-[17px]">{item.title}</span>
                  <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton asChild>
                        <a  href={subItem.url}>
                          {subItem.icon && <subItem.icon  />}
                          <span className="font-semibold ">{subItem.title}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
        <SidebarMenuItem >
          <SidebarMenuButton className='mt=5 hover:bg-blue-500 hover:text-white' asChild tooltip="Faculty">
            <a  href="/Faculty">
              <Users2 className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Faculty</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Faculty Batch">
            <a  href="/Faculty-Batch">
              <UserCog className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Faculty Batch</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Branch Material List">
            <a  href="/Branch-Material-List">
              <Boxes className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Branch Material List</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Login Log">
            <a  href="/Login-Log">
              <LogIn className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Login Log</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Upload Document">
            <a  href="/Upload-Document">
              <UploadCloud className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Upload Document</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Download Document">
            <a  href="/Download-Document">
              <DownloadCloud className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Download Document</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Expense TIPS-G">
            <a  href="/Expense-TIPS-G">
              <Wallet className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Expense TIPS-G</span>
            </a>

          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Nominate">
            <a  href="/Nominate">
              <UserCheck className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Nominate</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Employee Dashboard">
            <a  href="/Employee-Dashboard">
              <Briefcase className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Employee Dashboard</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Manage Center">
            <a  href="/Manage-Center">
              <Settings className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Manage Center</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>

        <SidebarMenuItem>
          <SidebarMenuButton className='hover:bg-blue-500 hover:text-white' asChild tooltip="Course List">
            <a  href="/Course-List">
              <BookOpenCheck className="h-4 w-4" />
              <span className="font-semibold text-[17px]">Course List</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>


      </SidebarMenu>
    </SidebarGroup>
  )
}
