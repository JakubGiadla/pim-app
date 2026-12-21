import "server-only"
import { createWidget, deleteWidgetFromPage, findWidgetsByPageId, updateWidgetConfig, updateWidgetsLayout, updateWidgetTarget } from "@/app/features/widgets/widget.repository"
import type { WidgetType } from "@/app/generated/prisma/enums"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser} from "@/app/features/pages/page.repository"
import { findPropertiesByPageId } from "@/app/features/properties/property.repository"
import { findRowsByPageId } from "@/app/features/rows/row.repository"
import { formatCell } from "@/app/features/properties/formatCell"
import { toValues } from "@/app/features/rows/row.service"
import { findCity } from "@/app/features/weather/weather.api"

export async function listWidgetsOfMyPage(pageId: string){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    const widgets = await findWidgetsByPageId(page.id);

    return {success: true as const, pageWidgets: widgets}
}

export async function addWidgetToMyPage({pageId, type}: {pageId: string, type: WidgetType}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type === "DATABASE"){
        return {success: false as const, error: "Widgets only on dashboards"}
    }

    const widgets = await findWidgetsByPageId(page.id);

    const widgetPlace = Math.max(0, ...widgets.map((widget) => widget.y + widget.h))

    await createWidget({pageId: pageId, type: type, x: 0, y: widgetPlace, w: 4, h: 3});

    return {success: true as const}
}

export async function saveLayoutOfMyPage({pageId, layout}: {pageId: string, layout: { i: string; x: number; y: number; w: number; h: number }[]}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId ,userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    await updateWidgetsLayout({pageId: pageId, layout: layout});

    return {success: true as const}
}

export async function deleteMyWidget({widgetId, pageId}: {widgetId: string, pageId: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId ,userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    await deleteWidgetFromPage({widgetId: widgetId, pageId: pageId});

    return {success: true as const}
}

export async function setMyWidgetTarget({pageId, widgetId, targetPageId}: {pageId: string, widgetId: string, targetPageId: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId ,userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    const targetPage = await findPageforUser({id: targetPageId, userId: user.userId});

    if(targetPage === null){
        return {success: false as const, error: "Could not find the target page"}
    }

    if(targetPage.type !== "DATABASE"){
        return {success: false as const, error: "Page is not Database type"}
    }

    const result = await updateWidgetTarget({widgetId, pageId, targetPageId});

    if(result.count === 0){
        return {success: false as const, error: "Could not find the widget"}
    }

    return {success: true as const}
}

export async function getDatabaseWidgetContent(targetPageId: string){
    const user = await requireUser();

    const targetPage = await findPageforUser({id: targetPageId, userId: user.userId});

    if(targetPage === null){
        return null;
    }

    const columns = await findPropertiesByPageId(targetPageId);
    const firstColumn = columns[0];
    const statusColumn = columns.find((column) => column.type === "STATUS");

    const rows = await findRowsByPageId(targetPageId);


    return {
        name: targetPage.name,
        items: rows.map((row) => ({
            title: formatCell(toValues(row.values)[firstColumn.id], firstColumn.type) || "Untitled",
            status: statusColumn ? formatCell(toValues(row.values)[statusColumn.id], statusColumn.type) : null,
        }))
    }
}

export async function setMyWeatherCity({pageId, widgetId, city}: {pageId: string, widgetId: string, city: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const , error: "Could not find the page"}
    }

    const found = await findCity(city);
    if(found === null){
        return {success: false as const, error: "City not found"}
    }

    const result = await updateWidgetConfig({widgetId, pageId, config: found});
    if(result.count === 0){
        return {success: false as const, error: "Could not find the widget"}
    }

    return {success: true as const}
}

