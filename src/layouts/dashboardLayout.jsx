// import { cookies } from "next/headers"
import { SidebarProvider, SidebarTrigger , SidebarInset} from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/ui/app-sidebar";
import { Outlet } from "react-router-dom";
import { Sidebar, useSidebar } from "@/components/ui/sidebar"
import React, {useState} from "react"

export const DashboardLayout =  ()  =>{
  const [open, setOpen] = useState(true)
  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
       <Sidebar variant="sidebar" collapsible="icon"/>
        <SidebarInset>
        <AppSidebar />
        <main >
          <SidebarTrigger />
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
