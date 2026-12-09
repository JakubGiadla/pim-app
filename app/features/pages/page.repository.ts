import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function findPagesByUserId(userId: string){
    return prisma.page.findMany({
        where: {userId, deletedAt: null},
        orderBy: {createdAt: "asc"},
        select: {id: true, name: true, type: true}
    });
}