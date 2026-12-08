import { getCurrentUser } from "@/app/features/auth/session";
import {
  SidebarMenuButton,
  SidebarMenu,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/features/auth/auth.actions";
import { redirect } from 'next/navigation'

export default async function UserInfo(){
    const user = await getCurrentUser();
    if(user.success){
        return (
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <span>{user.userEmail}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <form action={logoutAction}>
                        <SidebarMenuButton type="submit">
                            <LogOut />
                            <span>Log out</span>
                        </SidebarMenuButton>
                    </form>
                </SidebarMenuItem>
            </SidebarMenu>
        )
    }
    return redirect("/login");
}