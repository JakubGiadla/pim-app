import "server-only"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser, touchPage} from "@/app/features/pages/page.repository"
import { createProperty, deletePropertyFromPage, findPropertiesByPageId, findPropertyOnPage, updatePropertyName } from "@/app/features/properties/property.repository";
import type { PropertyType } from "@/app/generated/prisma/enums";
import { Prisma } from "@/app/generated/prisma/client";

export async function listPropertiesOfMyPage(pageId: string){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type === "DATABASE"){
        const properties = await findPropertiesByPageId(page.id);
        return {success: true as const, properties}
    }

    return {success: false as const, error: "Page is not Database type"}
}

export async function addPropertyToMyPage({pageId, name, type}: {pageId: string, name: string, type: PropertyType}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type === "DATABASE"){
        const properties = await findPropertiesByPageId(page.id);

        if((type === "STATUS" || type === "DATE") && properties.some((p) => p.type === type)){
            return {success: false as const, error: "This database already has this column"}
        }

        const position = Math.max(-1, ...properties.map((p) => p.position)) + 1;

        try{
            await createProperty({pageId, name, type, position});
        }catch(error){
            if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"){
                return {success: false as const, error: "This property is already created"}
            }
            throw error;
        }

        await touchPage(pageId);
        return {success: true as const}
    }

    return {success: false as const, error: "Page is not Database type"}
}

export async function renameMyProperty({propertyId, pageId, name}: {propertyId: string, pageId: string, name: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type !== "DATABASE"){
        return {success: false as const, error: "Page is not Database type"}
    }

    const property = await findPropertyOnPage({propertyId, pageId})

    if(property === null){
        return {success: false as const, error: "Could not find the column"};
    }

    await updatePropertyName({propertyId, pageId, name});

    await touchPage(page.id);

    return {success: true as const}
}

export async function deleteMyProperty({pageId, propertyId}: {pageId: string, propertyId: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type !== "DATABASE"){
        return {success: false as const, error: "Page is not Database type"}
    }

    const property = await findPropertyOnPage({propertyId, pageId})

    if(property === null){
        return {success: false as const, error: "Could not find the column"};
    }

    if(property.position === 0){
        return {success: false as const, error: "Cannot delete the first column"}
    }

    await deletePropertyFromPage({pageId, propertyId});

    await touchPage(page.id);

    return {success: true as const}
}