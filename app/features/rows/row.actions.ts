"use server"

import { rowSchema } from "./row.schemas"
import { addRowToMyPage } from "./row.service";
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