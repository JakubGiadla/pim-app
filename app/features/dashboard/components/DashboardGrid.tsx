'use client'
import { useState } from "react"
import ReactGridLayout, { useContainerWidth, type Layout } from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import type { WidgetType } from "@/app/generated/prisma/client"
import { saveLayoutAction } from "../../widgets/widget.actions"
import { toast } from "sonner"

type WidgetItem = {
    id: string,
    type: WidgetType,
    x: number,
    y: number,
    w: number,
    h: number,
}

export default function DashboardGrid({widgets, pageId}: {widgets: WidgetItem[], pageId: string}){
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
                >
                        {widgets.map((widget) => (
                            <div key={widget.id} className="rounded-xl border bg-card p-3">
                            {widget.type}
                            </div>
                            
                    ))}
                </ReactGridLayout>
            )}
        </div>
    )
}