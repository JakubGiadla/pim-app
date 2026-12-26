import "server-only"
import { prisma } from "@/app/lib/prisma"
import { Prisma } from "@/app/generated/prisma/client"

export async function findRowsByPageId(pageId: string){
    return prisma.row.findMany({
        where: {pageId},
        orderBy: {createdAt: "asc"},
        select: {id: true, values: true}
    })
}

export async function createRow(pageId: string){
    return prisma.row.create({
        data : {
            pageId: pageId
        }
    })
}

export async function findRowOnPage({rowId, pageId}: {rowId: string, pageId: string}){
    return prisma.row.findFirst({
        where: {id: rowId, pageId},
        select: {values: true}
    })
}

export async function updateRowValues({rowId, pageId, values}: {rowId: string, pageId: string, values: Prisma.InputJsonObject}){
    return prisma.row.update({
        where: {id: rowId, pageId},
        data: {values: values}
    })
}

export async function deleteRowFromPage({rowId, pageId}: {rowId: string, pageId: string}){
    return prisma.row.deleteMany({
        where: {id: rowId, pageId}
    })
}
