"use server"
import { changeViewSchema, pageSchema } from "@/app/features/pages/page.schemas"
import { changeViewOfMyPage, createMyPage } from "./page.service";
import { refresh } from "next/cache";


export async function createPageAction(input: unknown){
    const parsed = pageSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid page type"}
    }

    const results = await createMyPage(parsed.data.type);
    if(results.success) refresh();

    return results;
}

export async function changeViewAction(input: unknown){
    const parsed = changeViewSchema.safeParse(input);

     if(!parsed.success){
        return {success: false as const, error: "Invalid view type"}
    }

    const results = await changeViewOfMyPage({pageId: parsed.data.pageId, view: parsed.data.view});
    if(results.success) refresh();

    return results;
}