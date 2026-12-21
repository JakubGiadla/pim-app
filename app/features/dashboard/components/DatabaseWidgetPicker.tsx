'use client'

import { setWidgetTargetAction } from "@/app/features/widgets/widget.actions"
import { toast } from "sonner"

export default function DatabaseWidgetPicker({pageId, widgetId, databases}: {pageId: string, widgetId: string, databases: {id: string, name: string}[]}){
    
    async function handleChoose(targetPageId: string){
        const results = await setWidgetTargetAction({pageId, widgetId, targetPageId})

        if(!results.success){
            toast.error(results.error)
        }


    }
    
    
    if(databases.length === 0){
        return (<p>No databases yet!</p>)
    }

    return (
        <select
        className="no-drag h-9 rounded-md border px-3 text-sm"
        defaultValue=""
        onChange={(event) => {handleChoose(event.currentTarget.value)}}
        >   
            <option value="" disabled>
                Choose a database...
            </option>
            {databases.map((db) => (
                <option key={db.id} value={db.id}>{db.name}</option>
            ))}
        </select>
    )
}