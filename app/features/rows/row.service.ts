import "server-only"
import { createRow, findRowsByPageId } from "@/app/features/rows/row.repository"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser } from "../pages/page.repository"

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
        return {success: true as const}
    }

    return {success: false as const, error: "Page is not database type"}
}

function toValues(json: unknown): Record<string, unknown>{

    if(typeof json === "object" && json !== null && !Array.isArray(json)){
        return json as Record<string, unknown>
    }

    return {}
}
