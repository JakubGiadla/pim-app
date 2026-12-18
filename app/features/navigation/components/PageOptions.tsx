"use client"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SidebarMenuAction } from "@/components/ui/sidebar";
import { MoreHorizontal, Pencil } from "lucide-react";

export default function PageOptions({onRename}: {onRename: () => void}) {
    
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuAction showOnHover/>}>
                <MoreHorizontal/>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" finalFocus={false}>
                <DropdownMenuItem onClick={onRename}>
                    <Pencil/>
                    Rename
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}