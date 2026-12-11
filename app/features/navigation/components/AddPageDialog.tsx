"use client"
import { useState } from "react"
import { LayoutDashboard, Plus, Table } from "lucide-react"
import { Dialog, DialogTrigger, DialogContent,
     DialogHeader, DialogTitle
    } from "@/components/ui/dialog"
import { toast } from "sonner"
import type { PageType } from "@/app/generated/prisma/enums";
import { createPageAction } from "@/app/features/pages/page.actions"
import { SidebarGroupAction } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation"

export default function AddPageDialog(){
    const [open, setOpen] = useState(false);
    const router = useRouter();

    async function handleAdd(type: PageType){
        const result = await createPageAction({type});

        if(!result.success){
            toast.error(result.error);
            return;
        }

        toast.success("Page added");
        setOpen(false);
        router.push(`/pages/${result.pageId}`);
        
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<SidebarGroupAction/>}>
                <Plus/>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        Add page
                    </DialogTitle>
                </DialogHeader>
                <div className="grid gird-cols-2 gap-3">
                    <Button variant="outline" className="h-24 flex-cols gap-2" onClick={() => handleAdd("DASHBOARD")}>
                        <LayoutDashboard/>
                        Empty Page
                    </Button>
                    <Button variant="outline" className="h-24 flex-cols gap-2" onClick={() => handleAdd("DATABASE")}>
                        <Table/>
                        Empty Database
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
