"use server"

import { rowSchema, updateCellSchema } from "@/app/features/rows/row.schemas"
import { addRowToMyPage, updateCellOnMyPage } from "@/app/features/rows/row.service";
import { refresh } from "next/cache";

export async function addRowAction(input: unknown){
    const parsed = rowSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid row property"}
    }

    const results = await addRowToMyPage(parsed.data.pageId);
    if(results.success) refresh();

    return results;
}

export async function updateCellAction(input: unknown){
    const parsed = updateCellSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid cell data"}
    }

    const results = await updateCellOnMyPage(parsed.data);
    if(results.success) refresh();

    return results;
}