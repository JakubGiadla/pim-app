import "server-only"
import { prisma } from "@/app/lib/prisma"
import type { PageType, ViewType } from "@/app/generated/prisma/client"

export async function findPagesByUserId(userId: string){
    return prisma.page.findMany({
        where: {userId, deletedAt: null},
        orderBy: {createdAt: "asc"},
        select: {id: true, name: true, type: true}
    });
}

export async function createPage(data: {userId: string, name: string, type: PageType, view?: ViewType}){
    return prisma.page.create({
        data,
    })
}

export async function findPageforUser({id, userId}: {id: string, userId: string}){
    return prisma.page.findFirst({
        where: {id, userId, deletedAt: null },
        select: {id: true, name: true, type: true, view: true}
    });
}

export async function findLibraryPages(userId: string){
    return prisma.page.findMany({
        where: {userId, deletedAt: null},
        orderBy: {lastEditedAt: "desc"},
        select: {id: true, name: true, type: true, lastEditedAt: true}
    });
}