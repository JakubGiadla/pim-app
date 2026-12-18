import "server-only"
import { prisma } from "@/app/lib/prisma"
import type { PageType, ViewType, PropertyType } from "@/app/generated/prisma/client"

export async function findPagesByUserId(userId: string){
    return prisma.page.findMany({
        where: {userId, deletedAt: null},
        orderBy: {createdAt: "asc"},
        select: {id: true, name: true, type: true}
    });
}

export async function createPage(data: {userId: string, name: string, type: PageType, view?: ViewType, properties?: {name: string, type: PropertyType, position: number}[]}){
    return prisma.page.create({
        data: {
            userId: data.userId,
            name: data.name,
            type: data.type,
            view: data.view,
            properties: data.properties ? {create: data.properties} : undefined
        }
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

export async function touchPage(pageId: string){
    return prisma.page.update({
        where: {id: pageId},
        data: {lastEditedAt: new Date()}
    });
}

export async function updatePageView({pageId, view}: {pageId: string, view: ViewType}){
    return prisma.page.update({
        where: {id: pageId},
        data: {view: view}
    })
}

export async function updatePageName({pageId, name}: {pageId: string, name: string}){
    return prisma.page.update({
        where: {id: pageId},
        data: {name: name}
    })
}

export async function movePageToTrash(pageId: string){
    return prisma.page.update({
        where: {id: pageId},
        data: {deletedAt: new Date()}
    })
}

export async function findTrashedPages(userId: string){
    return prisma.page.findMany({
        where: {userId, deletedAt: {not: null}},
        orderBy: {deletedAt: "desc"},
        select: {id: true, name: true, type: true, deletedAt: true},
    })
}

export async function findTrashedPageForUser({id, userId}: {id: string, userId: string}){
    return prisma.page.findFirst({
        where: {id, userId, deletedAt: {not: null}},
        select: {id: true}
    })
}

export async function restorePage(pageId: string){
    return prisma.page.update({
        where: {id: pageId},
        data: {deletedAt: null}
    })
}

export async function deletePageForever(pageId: string){
    return prisma.page.delete({
        where: {id: pageId}
    })
}