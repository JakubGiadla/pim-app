"use client"
import { SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { useOptimistic, useState, useTransition } from "react";
import { renamePageAction } from "../../pages/page.actions";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import PageOptions from "./PageOptions";

export default function PageItem({ pageId, name }: { pageId: string, name: string }) {
    const [edit, setEdit] = useState(false);
    const [shownName, setShownName] = useOptimistic(name);
    const [, startTransition] = useTransition();

    function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
        const newName = event.currentTarget.value.trim();
        setEdit(false);

        if (newName === "" || newName === name) return;
        startTransition(async () => {
            setShownName(newName);
            const results = await renamePageAction({ pageId, name: newName });
            if (!results.success) toast.error(results.error);
        })
    }


    return (
        <SidebarMenuItem>
            {edit ? (
                <Input
                    defaultValue={name}
                    autoFocus
                    onBlur={handleBlur}
                    onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur() }}
                    className="h-8"
                />
            ) : (
                <>
                    <SidebarMenuButton render={<Link href={`/pages/${pageId}`} />}>
                        <span>{shownName}</span>
                    </SidebarMenuButton>
                    <PageOptions onRename={() => setEdit(true)}/>
                </>
            )}
        </SidebarMenuItem>
    )
}