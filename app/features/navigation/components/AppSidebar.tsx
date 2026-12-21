import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupLabel,
  SidebarMenuSkeleton,
  
} from "@/components/ui/sidebar"
import { House, LibraryBig, Trash } from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"
import UserInfo from "@/app/features/navigation/components/UserInfo"
import PagesList from "@/app/features/navigation/components/PagesList"
import AddPageDialog from "@/app/features/navigation/components/AddPageDialog"

export default function AppSidebar(){
    return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link href={"/home"}/>}>
                        <House/>
                        <span>Home</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>

        <SidebarGroup>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link href={"/library"}/>}>
                        <LibraryBig/>
                        <span>Library</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
            <SidebarGroupLabel>
                <span>Private</span>
            </SidebarGroupLabel>
                <AddPageDialog/>
            <SidebarMenu>
                    <Suspense fallback={<SidebarMenuSkeleton/>}>
                        <PagesList/>
                    </Suspense>
            </SidebarMenu>
        </SidebarGroup>

      </SidebarContent>
      <SidebarFooter>

        <SidebarGroup>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton render={<Link href={"/trash"}/>}>
                        <Trash/>
                        <span>Trash</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarGroup>

        <Suspense fallback={<SidebarMenuSkeleton/>}>
            <UserInfo/>
        </Suspense>

        </SidebarFooter>
    </Sidebar>
  )
}