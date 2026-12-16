'use client'
import { useState } from "react"
import ReactGridLayout, { useContainerWidth, type Layout } from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import type { WidgetType } from "@/app/generated/prisma/client"
import { deleteWidgetAction, saveLayoutAction } from "../../widgets/widget.actions"
import { toast } from "sonner"
import { CircleX } from "lucide-react"
import { Button } from "@/components/ui/button"
import DatabaseWidgetPicker from "./DatabaseWidgetPicker"

type WidgetItem = {
    id: string,
    type: WidgetType,
    x: number,
    y: number,
    w: number,
    h: number,
    targetPageId: string | null;
}

export default function DashboardGrid({widgets, pageId, databases}: {widgets: WidgetItem[], pageId: string, databases: {id: string, name: string}[]}){
    const { width, containerRef, mounted } = useContainerWidth();
    const [layout, setLayout] = useState<Layout>(widgets.map((widget) => (
        {i: widget.id, x: widget.x, y: widget.y, w: widget.w, h: widget.h}
    )));

    async function handleSave(layout: Layout){
        const results = await saveLayoutAction({pageId, layout});

        if(!results.success){
            toast.error(results.error)
        }

    }

    async function handleDelete({widgetId, pageId}: {widgetId: string, pageId: string}){
        const results = await deleteWidgetAction({widgetId: widgetId, pageId: pageId});

        if(!results.success){
            toast.error(results.error)
        }

    }

    if(widgets.length === 0){
        return (
            <p>No widgets yet!</p>
        )
    }

    return (
        <div ref={containerRef}>
            {mounted && (
                <ReactGridLayout
                width={width}
                layout={layout}
                onLayoutChange={setLayout}
                onDragStop={(layout) => handleSave(layout)}
                onResizeStop={(layout) => handleSave(layout)}
                gridConfig={{cols: 12, rowHeight: 40}}
                dragConfig={{cancel: ".no-drag"}}
                >
                        {widgets.map((widget) => (
                            <div key={widget.id} className="rounded-xl border bg-card p-3">
                                    <Button variant="ghost" className="no-drag absolute top-1 right-1" onClick={() => handleDelete({widgetId: widget.id, pageId: pageId})}>
                                        <CircleX/>
                                    </Button>
                            {(widget.type === "DATABASE" && widget.targetPageId === null) ? (
                                <DatabaseWidgetPicker pageId={pageId} widgetId={widget.id} databases={databases} />
                            ) : (
                                <p>{widget.type}</p>
                            )}
                            </div>
                            
                    ))}
                </ReactGridLayout>
            )}
        </div>
    )
}