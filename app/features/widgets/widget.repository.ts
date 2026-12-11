import "server-only"
import { prisma } from "@/app/lib/prisma"
import type { WidgetType } from "@/app/generated/prisma/enums"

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