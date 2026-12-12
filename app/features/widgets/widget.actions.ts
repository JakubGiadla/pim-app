"use server"
import { saveLayoutSchema, widgetSchema } from "@/app/features/widgets/widget.schemas"
import { addWidgetToMyPage, saveLayoutOfMyPage } from "./widget.service";
import { refresh } from "next/cache";

export async function createWidgetAction(input: unknown){
    const parsed = widgetSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid widget data"}
    }

    const results = await addWidgetToMyPage({pageId: parsed.data.pageId, type: parsed.data.type})
    
    if(results.success){
        refresh();
    }

    return results;
}

export async function saveLayoutAction(input: unknown){
    const parsed = saveLayoutSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid layout data"}
    }

    const results = await saveLayoutOfMyPage({pageId: parsed.data.pageId, layout: parsed.data.layout});

    return results;
}