import "server-only"
import { createRow, findRowsByPageId } from "@/app/features/rows/row.repository"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser } from "../pages/page.repository"
import { notFound } from "next/navigation";

export async function listRowsOfMyPage(pageId: string){
    const user = await requireUser()

    const page = await findPageforUser({id: pageId, userId: user.userId})

    if(page === null){
        notFound();
    }

    if(page.type === "DATABASE"){
        const rows = await findRowsByPageId(page.id);
        return {success: true as const, rows}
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
