"use client"

import { ViewType } from "@/app/generated/prisma/enums";
import { Button } from "@/components/ui/button";
import { changeViewAction } from "../../pages/page.actions";
import { toast } from "sonner"


const VIEWS = [
    { value: "TABLE", label: "Table", enabled: true },
    { value: "LIST", label: "List", enabled: true },
    { value: "BOARD", label: "Board", enabled: false },
    { value: "CALENDAR", label: "Calendar", enabled: false },
] as const;


export default function ViewSwitcher({ pageId, currentView }: { pageId: string, currentView: ViewType }) {

    async function handleChangeView(view: ViewType) {
        const results = await changeViewAction({ pageId: pageId, view: view });

        if (!results.success) {
            toast.error(results.error);
        }
    }


    return (
        <div className="flex gap-2">
            {VIEWS.map((v) =>
                <Button
                    key={v.value}
                    disabled={!v.enabled}
                    onClick={() => handleChangeView(v.value)}
                    variant={currentView === v.value ? "default" : "outline"}
                >
                    {v.label}
                </Button>)}
        </div>
    )
}