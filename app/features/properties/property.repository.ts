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
        select: {id: true, type: true, position: true}
    })
}

export async function updatePropertyName({propertyId, pageId, name}: {propertyId: string, pageId: string, name: string}){
    return prisma.property.updateMany({
        where: {id: propertyId, pageId},
        data: {name}
    })
}

export async function deletePropertyFromPage({propertyId, pageId}: {propertyId: string, pageId: string}){
    return prisma.property.deleteMany({
        where: {id: propertyId, pageId}
    })
}

