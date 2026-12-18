"use client"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SidebarMenuAction } from "@/components/ui/sidebar";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export default function PageOptions({onRename, onTrash}: {onRename: () => void, onTrash: () => void}) {
    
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
                <DropdownMenuItem variant="destructive" onClick={onTrash}>
                    <Trash2/>
                    Move to trash
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}