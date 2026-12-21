"use client"

import { toast } from "sonner";
import { deletePageForeverAction, restorePageAction } from "@/app/features/pages/page.actions"
import { Button } from "@/components/ui/button";
import { RotateCcw, Trash2 } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";


export default function TrashPageAction({ pageId }: { pageId: string }) {

    async function handleRestore() {
        const results = await restorePageAction({ pageId });
        if (!results.success) {
            toast.error(results.error)
            return
        }
        toast.success("Page restored")
    }

    async function handleDelete(){
        const results = await deletePageForeverAction({pageId});
        if(!results.success){
            toast.error(results.error)
            return;
        }
        toast.success("Page permanently deleted");
    }

    return (
        <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={handleRestore}>
                <RotateCcw />
                Restore
            </Button>
            <AlertDialog>
                <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
                    <Trash2 />
                    Delete forever!
                </AlertDialogTrigger>

                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this page forever?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This can&apos;t be undone. All rows, columns and widgets on this page will be deleted.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction variant="destructive" onClick={handleDelete}>
                            Delete forever
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}