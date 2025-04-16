import { AppSidebar } from "../../components/ui/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
} from "../../components/ui/sidebar"
import Header from "./Header"

export default function Page() {
  return (
    <SidebarProvider style={{ "--sidebar-width": "15rem" }}>
      {/* Pass setActivePage to Sidebar */}
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-auto">
          
        </main>
      </SidebarInset>
    </SidebarProvider>

  )
}
