import "server-only"
import { createRow, deleteRowFromPage, findRowOnPage, findRowsByPageId, updateRowValues } from "@/app/features/rows/row.repository"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser, touchPage } from "@/app/features/pages/page.repository"
import { Prisma } from "@/app/generated/prisma/client"
import { findPropertyOnPage } from "@/app/features/properties/property.repository"
import { cellValueSchema } from "@/app/features/rows/row.schemas"

export async function listRowsOfMyPage(pageId: string){
    const user = await requireUser()

    const page = await findPageforUser({id: pageId, userId: user.userId})

    if(page === null){
        return { success: false as const, error: "Could not find the page" }
    }

    if(page.type === "DATABASE"){
        const rows = await findRowsByPageId(page.id);
        return {success: true as const, rows: rows.map((row) => ({
            id: row.id,
            values: toValues(row.values)
        }))}
    }

    return {success: false as const, error: "Page is not database type"}
}

export async function addRowToMyPage(pageId: string){
    const user = await requireUser()

    const page = await findPageforUser({id: pageId, userId: user.userId})

     if(page === null){
        return { success: false as const, error: "Could not find the page" }
    }

    if(page.type === "DATABASE"){
        await createRow(pageId);
        await touchPage(pageId);
        return {success: true as const}
    }

    return {success: false as const, error: "Page is not database type"}
}

export function toValues(json: unknown): Record<string, unknown>{

    if(typeof json === "object" && json !== null && !Array.isArray(json)){
        return json as Record<string, unknown>
    }

    return {}
}

export async function updateCellOnMyPage({pageId, rowId, propertyId, value}: {pageId: string, rowId: string, propertyId: string, value: string | boolean}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type !== "DATABASE"){
        return {success: false as const, error: "Page is not Database type"}
    }

    const row = await findRowOnPage({rowId: rowId, pageId: pageId});

    if(row === null){
        return {success: false as const, error: "Could not find the row"}
    }


    const property = await findPropertyOnPage({propertyId: propertyId, pageId: pageId});

    if(property === null){
        return {success: false as const, error: "Could not find the property"}
    }

    const parsed = cellValueSchema(property.type).safeParse(value);

    if(!parsed.success){
        return {success: false as const, error: "Invalid value for this column"};
    }

    const current = toValues(row.values);
    const merged = {...current, [property.id]: parsed.data}

    await updateRowValues({rowId: rowId, pageId: pageId, values: merged as Prisma.InputJsonObject});
    await touchPage(pageId);

    return {success: true as const}
}

export async function deleteRowFromMyPage({pageId, rowId}: {pageId: string, rowId: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type !== "DATABASE"){
        return {success: false as const, error: "Page is not Database type"}
    }

    const deleted = await deleteRowFromPage({rowId: rowId, pageId: pageId});

    if(deleted.count === 0){
        return {success: false as const, error: "Could not find the row"}
    }

    await touchPage(pageId);

    return {success: true as const}
}
