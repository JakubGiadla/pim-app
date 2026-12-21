"use server"
import { changeViewSchema, pageSchema, renamePageSchema, trashPageSchema } from "@/app/features/pages/page.schemas"
import { changeViewOfMyPage, createMyPage, deleteMyPageForever, renameMyPage, restoreMyPage, trashMyPage } from "@/app/features/pages/page.service";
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

export async function renamePageAction(input: unknown){
    const parsed = renamePageSchema.safeParse(input);

     if(!parsed.success){
        return {success: false as const, error: "Invalid page name"}
    }

    const results = await renameMyPage({pageId: parsed.data.pageId, name: parsed.data.name})
    if(results.success) refresh();

    return results;
}

export async function trashPageAction(input: unknown){
    const parsed = trashPageSchema.safeParse(input);

     if(!parsed.success){
        return {success: false as const, error: "Could not find the page"}
    }

    const results = await trashMyPage(parsed.data.pageId);
    if(results.success) refresh();

    return results;
}

export async function restorePageAction(input: unknown){
    const parsed = trashPageSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Could not find the page"}
    }

    const results = await restoreMyPage(parsed.data.pageId);
    if(results.success) refresh();

    return results;
}

export async function deletePageForeverAction(input: unknown){
    const parsed = trashPageSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Could not find the page"}
    }

    const results = await deleteMyPageForever(parsed.data.pageId);
    if(results.success) refresh();

    return results;
}