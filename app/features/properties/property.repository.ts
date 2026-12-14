import "server-only"
import { prisma } from "@/app/lib/prisma"
import { PropertyType } from "@/app/generated/prisma/enums";

export async function findPropertiesByPageId(pageId: string){
    return prisma.property.findMany({
        where: {pageId},
        orderBy: {position: "asc"},
        select: {id: true, name: true, type: true, position: true}
    });
}

export async function createProperty(data: {pageId: string, name: string, type: PropertyType, position: number;}){
    return prisma.property.create({
        data,
    });
}

export async function findPropertyOnPage({propertyId, pageId}: {propertyId: string, pageId: string}){
    return prisma.property.findFirst({
        where: {id: propertyId, pageId},
        select: {id: true, type: true}
    })
}