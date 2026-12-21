"use client"
import { useState } from "react"
import { CloudSun, Database, Music, Plus } from "lucide-react"
import { Dialog, DialogTrigger, DialogContent,
     DialogHeader, DialogTitle
    } from "@/components/ui/dialog"
import { toast } from "sonner"
import { Button } from "@/components/ui/button";
import { createWidgetAction } from "@/app/features/widgets/widget.actions"
import type { WidgetType } from "@/app/generated/prisma/enums"

export default function AddWidgetDialog({pageId}: {pageId: string}){
    const [open, setOpen] = useState(false);

    async function handleAdd(type: WidgetType){
        const result = await createWidgetAction({pageId: pageId, type: type});

        if(!result.success){
            toast.error(result.error);
            return;
        }

        toast.success("Widget added");
        setOpen(false);
        
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button className="m-2"><Plus/>Add widget</Button>}>
                <Plus/>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        Add Widget
                    </DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-3 gap-3">
                    <Button variant="outline" className="h-24 flex-col gap-2" onClick={() => handleAdd("DATABASE")}>
                        <Database/>
                        Database
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2" onClick={() => handleAdd("WEATHER")}>
                        <CloudSun/>
                        Weather
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2" onClick={() => handleAdd("SPOTIFY")}>
                        <Music/>
                        Spotify
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
