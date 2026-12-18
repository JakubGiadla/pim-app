"use client"

import { toast } from "sonner";
import { restorePageAction } from "../page.actions"
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";


export default function TrashPageAction({pageId}: {pageId: string}) {

    async function handleRestore() {
        const results = await restorePageAction({ pageId });
        if (!results.success) {
            toast.error(results.error)
            return
        }
        toast.success("Page restored")
    }

    return (
        <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={handleRestore}>
                <RotateCcw/>
                Restore
            </Button>
        </div>
    )
}