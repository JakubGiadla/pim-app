'use client'
import { useState } from "react"
import ReactGridLayout, { useContainerWidth, type Layout } from "react-grid-layout"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import type { WidgetType } from "@/app/generated/prisma/client"
import { deleteWidgetAction, saveLayoutAction } from "@/app/features/widgets/widget.actions"
import { toast } from "sonner"
import { CircleX } from "lucide-react"
import { Button } from "@/components/ui/button"
import DatabaseWidgetPicker from "@/app/features/dashboard/components/DatabaseWidgetPicker"
import WeatherCityForm from "@/app/features/dashboard/components/WeatherCityForm"
import { describeWeather } from "@/app/features/weather/weatherCode"
import SpotifyPlayer from "@/app/features/spotify/components/SpotifyPlayer"

type WidgetItem = {
    id: string,
    type: WidgetType,
    x: number,
    y: number,
    w: number,
    h: number,
    targetPageId: string | null,
    content: { name: string, items: { title: string, status: string | null }[] } | null,
    city: string | null,
    weather: { temperature: number, code: number } | null,
}

function WidgetBody({ widget, pageId, databases, spotifyConnected }: { widget: WidgetItem, pageId: string, databases: { id: string, name: string }[], spotifyConnected: boolean }) {

    if (widget.type === "DATABASE" && widget.targetPageId === null) {
        return <DatabaseWidgetPicker pageId={pageId} widgetId={widget.id} databases={databases} />
    }


    if (widget.content !== null) {
        return (
            <div className="flex min-h-0 flex-1 flex-col">
                <p className="font-medium">{widget.content.name}</p>
                <ul className="overflow-y-auto text-sm">
                    {widget.content.items.map((item, index) => (
                        <li key={index} className="truncate">
                            • {item.title}
                            {item.status && <span className="text-muted-foreground"> · {item.status}</span>}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    if (widget.type === "DATABASE" && widget.content === null) {
        return <p className="text-sm text-muted-foreground">This database is in the trash!</p>
    }

    if (widget.type === "WEATHER" && widget.city === null) {
        return <WeatherCityForm pageId={pageId} widgetId={widget.id} />
    }

    if (widget.type === "WEATHER") {
        if (widget.weather === null) {
            return <div>
                <p className="font-medium">{widget.city}</p>
                <p className="text-sm text-muted-foreground">Weather unavailable</p>
            </div>
        }

        const { label, Icon } = describeWeather(widget.weather.code)

        return (
            <div>
                <p className="font-medium">{widget.city}</p>
                <div className="flex items-center gap-2">
                    <Icon className="size-8" />
                    <span className="text-2xl">{Math.round(widget.weather.temperature)}°C</span>
                </div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <a href="https://open-meteo.com/en/licence" target="_blank" className="no-drag text-xs text-muted-foreground">
                    Weather data by Open-Meteo.com (CC BY 4.0)
                </a>
            </div>
        )
    }

    if (widget.type === "SPOTIFY" && !spotifyConnected) {
        return (
            <a href="/api/spotify/login" className="no-drag inline-flex h-8 items-center rounded-md bg-primary px-3 text-sm text-primary-foreground">
                Connect Spotify
            </a>
        )
    }

    if (widget.type === "SPOTIFY") {
        return <SpotifyPlayer />
    }

    return <p>Coming soon!</p>
}

export default function DashboardGrid({ widgets, pageId, databases, spotifyConnected }: { widgets: WidgetItem[], pageId: string, databases: { id: string, name: string }[], spotifyConnected: boolean }) {
    const { width, containerRef, mounted } = useContainerWidth();
    const [layout, setLayout] = useState<Layout>(widgets.map((widget) => (
        { i: widget.id, x: widget.x, y: widget.y, w: widget.w, h: widget.h }
    )));

    async function handleSave(layout: Layout) {
        const results = await saveLayoutAction({ pageId, layout });

        if (!results.success) {
            toast.error(results.error)
        }

    }

    async function handleDelete({ widgetId, pageId }: { widgetId: string, pageId: string }) {
        const results = await deleteWidgetAction({ widgetId: widgetId, pageId: pageId });

        if (!results.success) {
            toast.error(results.error)
        }

    }

    if (widgets.length === 0) {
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
                    gridConfig={{ cols: 12, rowHeight: 40 }}
                    dragConfig={{ cancel: ".no-drag" }}
                >
                    {widgets.map((widget) => (
                        <div key={widget.id} className="flex flex-col overflow-hidden rounded-xl border bg-card p-3">
                            <div className="mb-2 flex items-center justify-between">
                                <span className="text-xs font-medium uppercase text-muted-foreground">{widget.type}</span>
                                <Button variant="ghost" size="icon-sm" className="no-drag" onClick={() => handleDelete({ widgetId: widget.id, pageId })}>
                                    <CircleX />
                                </Button>
                            </div>
                            <WidgetBody widget={widget} pageId={pageId} databases={databases} spotifyConnected={spotifyConnected} />
                        </div>

                    ))}
                </ReactGridLayout>
            )}
        </div>
    )
}
