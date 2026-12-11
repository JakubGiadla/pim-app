'use client'
import { useState } from "react"
import ReactGridLayout, { useContainerWidth, type Layout } from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"

const startLayout: Layout = [
    {i: "zakupy", x: 0, y: 0, w: 4, h: 3},
    {i: "pomysly", x: 4, y: 0, w: 4, h: 3},
    {i: "pogoda", x: 8, y: 0, w: 4, h: 3}
]

export default function DashboardGrid(){
    const { width, containerRef, mounted } = useContainerWidth();
    const [layout, setLayout] = useState<Layout>(startLayout);

    return (
        <div ref={containerRef}>
            {mounted && (
                <ReactGridLayout
                width={width}
                layout={layout}
                onLayoutChange={setLayout}
                gridConfig={{cols: 12, rowHeight: 40}}
                >
                    <div key="zakupy" className="rounded-xl border bg-card p-3">Lista zakupów</div>
                    <div key="pomysly" className="rounded-xl border bg-card p-3">Pomysły</div>
                    <div key="pogoda" className="rounded-xl border bg-card p-3">Pogoda</div>
                </ReactGridLayout>
            )}
        </div>
    )
}