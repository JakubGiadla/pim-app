import DashboardGrid from "@/app/features/dashboard/components/DashboardGrid";
import { getMyPage } from "@/app/features/pages/page.service";
import { Suspense } from "react";
import { listWidgetsOfMyPage } from "@/app/features/widgets/widget.service"
import AddWidgetDialog from "@/app/features/dashboard/components/AddWidgetDialog";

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
    const widgets = await listWidgetsOfMyPage(id);
    const widgetList = widgets.success ? widgets.pageWidgets : [];

    return (
        <div>
            <h1>{page.pageName}</h1>
            {page.pageType === "DASHBOARD"
                ? (
                    <>
                        <AddWidgetDialog pageId={id}/>
                        <DashboardGrid key={widgetList.map((w) => w.id).join(",")} widgets={widgetList} pageId={id}/>
                    </>
            )
                : `Database: view ${page.pageView}`
            }
        </div>
    )
}