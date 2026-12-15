import "server-only"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser, touchPage} from "@/app/features/pages/page.repository"
import { createProperty, findPropertiesByPageId } from "./property.repository";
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