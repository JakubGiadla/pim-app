import DashboardGrid from "@/app/features/dashboard/components/DashboardGrid";
import { getMyPage, listMyPages } from "@/app/features/pages/page.service";
import { Suspense } from "react";
import { listWidgetsOfMyPage } from "@/app/features/widgets/widget.service"
import AddWidgetDialog from "@/app/features/dashboard/components/AddWidgetDialog";
import { listPropertiesOfMyPage } from "@/app/features/properties/property.service";
import DatabaseTable from "@/app/features/properties/components/DatabaseTable";
import { notFound } from "next/navigation";
import AddPropertyDialog from "@/app/features/properties/components/AddPropertyDialog";
import { listRowsOfMyPage } from "@/app/features/rows/row.service";
import AddRowButton from "@/app/features/properties/components/AddRowButton";
import ViewSwitcher from "@/app/features/properties/components/ViewSwitcher";
import DatabaseList from "@/app/features/properties/components/DatabaseList";
import { getDatabaseWidgetContent } from "@/app/features/widgets/widget.service";
import { weatherConfigSchema } from "@/app/features/weather/weather.schemas";
import { getWeatherSafe } from "@/app/features/weather/weather.api";
import { isMySpotifyConnected } from "@/app/features/spotify/spotify.service";
import DatabaseBoard from "@/app/features/properties/components/DatabaseBoard";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <PageContent params={params} />
        </Suspense>
    )
}

async function PageContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const page = await getMyPage(id);
    const spotifyConnected = await isMySpotifyConnected();


    if (page.pageType === "DASHBOARD") {
        const myPages = await listMyPages();
        const databases = myPages.filter((p) => p.type === "DATABASE").map((p) => ({ id: p.id, name: p.name }));
        const widgets = await listWidgetsOfMyPage(id);
        const widgetList = widgets.success ? widgets.pageWidgets : [];

        const widgetsWithContent = await Promise.all(
            widgetList.map(async (widget) => {
                const config = weatherConfigSchema.safeParse(widget.config);
                const city = widget.type === "WEATHER" && config.success ? config.data.name : null;
                const weather = widget.type === "WEATHER" && config.success
                    ? await getWeatherSafe(config.data.lat, config.data.lon)
                    : null

                if (widget.type !== "DATABASE" || widget.targetPageId === null) {
                    return { ...widget, content: null, city, weather }
                }
                return { ...widget, content: await getDatabaseWidgetContent(widget.targetPageId), city, weather }
            })
        )


        return (
            <div>
                <h1>{page.pageName}</h1>
                <AddWidgetDialog pageId={id} />
                <DashboardGrid key={widgetList.map((w) => w.id).join(",")} widgets={widgetsWithContent} pageId={id} databases={databases} spotifyConnected={spotifyConnected} />
            </div>
        )
    }

    if (page.pageType === "DATABASE") {
        const propertiesResult = await listPropertiesOfMyPage(id);
        const propertyList = propertiesResult.success ? propertiesResult.properties : []

        const view = page.pageView ?? "TABLE"
        const rowsResult = await listRowsOfMyPage(id);
        const rowsList = rowsResult.success ? rowsResult.rows : [];


        return (
            <div>
                <h1 className="flex flex-row justify-center">{page.pageName}</h1>
                <div className="flex flex-row space-x-4">
                    <AddPropertyDialog pageId={id} />
                    <AddRowButton pageId={id} />
                </div>
                <div className="flex flex-row m-2">
                    <ViewSwitcher pageId={id} currentView={view} />
                </div>
                {view === "LIST" && <DatabaseList properties={propertyList} rows={rowsList} />}
                {view === "BOARD" && <DatabaseBoard properties={propertyList} rows={rowsList} pageId={id} />}
                {view !== "LIST" && view !== "BOARD" && <DatabaseTable properties={propertyList} rows={rowsList} pageId={id} />}
            </div>
        )
    }

    return notFound();
}