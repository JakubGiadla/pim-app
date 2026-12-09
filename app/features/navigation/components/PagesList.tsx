import { listMyPages } from "@/app/features/pages/page.service";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import Link from "next/link";

export default async function PagesList(){
    const pages = await listMyPages();

    if(pages.length === 0){
        return (
            <p className="px-2 text-xs text-muted-foreground m-5">No pages yet</p>
        )
    }

    return (
        <>
        {pages.map((page) => (
            <SidebarMenuItem key={page.id}>
                <SidebarMenuButton render={<Link href={`/pages/${page.id}`}/>}>
                    <span>{page.name}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        ))}
        </>
    )
}