import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function findPropertiesByPageId(pageId: string){
    return prisma.property.findMany({
        where: {pageId},
        orderBy: {position: "asc"},
        select: {id: true, name: true, type: true}
    });
}