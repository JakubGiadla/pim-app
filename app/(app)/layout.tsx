import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger
} from "@/components/ui/sidebar"
import AppSidebar from "@/app/features/navigation/components/AppSidebar"

export default function AuthLayout({children}: {children: React.ReactNode}){
    return (
        <SidebarProvider>
                <AppSidebar />              
            <SidebarInset>
                <header>
                    <SidebarTrigger />      
                </header>
                {children}                
            </SidebarInset>
        </SidebarProvider>
    )
}