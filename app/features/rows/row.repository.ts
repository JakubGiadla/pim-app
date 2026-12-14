import "server-only"
import { prisma } from "@/app/lib/prisma"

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
