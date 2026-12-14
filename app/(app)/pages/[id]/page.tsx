import DashboardGrid from "@/app/features/dashboard/components/DashboardGrid";
import { getMyPage } from "@/app/features/pages/page.service";
import { Suspense } from "react";
import { listWidgetsOfMyPage } from "@/app/features/widgets/widget.service"
import AddWidgetDialog from "@/app/features/dashboard/components/AddWidgetDialog";
import { listPropertiesOfMyPage } from "@/app/features/properties/property.service";
import DatabaseTable from "@/app/features/properties/components/DatabaseTable";
import { notFound } from "next/navigation";
import AddPropertyDialog from "@/app/features/properties/components/AddPropertyDialog";
import { listRowsOfMyPage } from "@/app/features/rows/row.service";
import AddRowButton from "@/app/features/properties/components/AddRowButton";

export default function Page({params}: {params: Promise<{id: string}>}){
    return(
        <Suspense fallback={<p>Loading...</p>}>
            <PageContent params={params}/>
        </Suspense>
    )
}

async function PageContent({params}: {params: Promise<{id: string}>}){
    const { id } = await params;
    const page = await getMyPage(id);

    if(page.pageType === "DASHBOARD"){
        const widgets = await listWidgetsOfMyPage(id);
        const widgetList = widgets.success ? widgets.pageWidgets : [];
        return (
            <div>
                 <h1>{page.pageName}</h1>
                 <AddWidgetDialog pageId={id}/>
                <DashboardGrid key={widgetList.map((w) => w.id).join(",")} widgets={widgetList} pageId={id}/>
            </div>
        )
    }

    if(page.pageType === "DATABASE"){
        const propertiesResult = await listPropertiesOfMyPage(id);
        const propertyList = propertiesResult.success ? propertiesResult.properties : []

        const rowsResult = await listRowsOfMyPage(id);
        const rowsList = rowsResult.success ? rowsResult.rows : []


        return (
            <div>
                <h1>{page.pageName}</h1>
                <div className="flex flex-row">
                    <AddPropertyDialog pageId={id}/>
                    <AddRowButton pageId={id}/>
                </div>
                <DatabaseTable properties={propertyList} rows={rowsList} pageId={id}/>
            </div>
        )
    }

    return notFound();
}