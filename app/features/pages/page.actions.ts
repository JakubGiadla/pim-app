"use server"
import { pageSchema } from "@/app/features/pages/page.schemas"
import { createMyPage } from "./page.service";
import { refresh } from "next/cache";


export async function createPageAction(input: unknown){
    const parsed = pageSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid page type"}
    }

    const results = await createMyPage(parsed.data.type);
    refresh();

    return {success: true as const, pageId: results.pageId}
}