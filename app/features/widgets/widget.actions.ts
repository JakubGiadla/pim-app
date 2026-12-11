"use server"
import { widgetSchema } from "@/app/features/widgets/widget.schemas"
import { addWidgetToMyPage } from "./widget.service";
import { refresh } from "next/cache";

export async function createWidgetAction(input: unknown){
    const parsed = widgetSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid widget data"}
    }

    const results = await addWidgetToMyPage({pageId: parsed.data.pageId, type: parsed.data.type})
    
    if(results.success){
        refresh();
        return {success: true as const, results}
    }

    return {success: false as const, error: "Could not find the Page"}
}