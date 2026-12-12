import "server-only"
import { prisma } from "@/app/lib/prisma"
import type { WidgetType } from "@/app/generated/prisma/enums"
import type { Layout } from "react-grid-layout";

export async function findWidgetsByPageId(pageId: string){
    return prisma.widget.findMany({
        where: {pageId},
        orderBy: {createdAt: "asc"},
        select: {id: true, type: true, x: true, y: true, w: true, h: true}
    });
}

export async function createWidget(data: {pageId: string, type: WidgetType, x: number, y: number, w: number, h: number}){
    return prisma.widget.create({
        data
    })
}

export async function updateWidgetsLayout({pageId, layout}: {pageId: string, layout: { i: string; x: number; y: number; w: number; h: number }[]}){
    return await prisma.$transaction(layout.map((item) => prisma.widget.updateMany({
        where: {id: item.i, pageId},
        data: {x: item.x, y: item.y, w: item.w, h: item.h}
    })))
}

export async function deleteWidgetFromPage({widgetId, pageId}: {widgetId: string, pageId: string}){
    return prisma.widget.deleteMany({
        where: {id: widgetId, pageId: pageId}
    })
}