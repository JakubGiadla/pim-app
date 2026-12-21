"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { addRowAction } from "@/app/features/rows/row.actions"
import { toast } from "sonner"

export default function AddRowButton({pageId}: {pageId: string}){
    
    async function handleAdd(){
        const results = await addRowAction({pageId});

        if(!results.success){
            toast.error(results.error)
        }

    }



    return (
        <Button onClick={handleAdd}>
            <Plus/>
            New row
        </Button>
    )
}