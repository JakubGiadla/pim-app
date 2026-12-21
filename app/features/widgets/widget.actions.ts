"use server"
import { deleteWidgetSchema, saveLayoutSchema, setWeatherCitySchema, setWidgetSchema, widgetSchema } from "@/app/features/widgets/widget.schemas"
import { addWidgetToMyPage, deleteMyWidget, saveLayoutOfMyPage, setMyWeatherCity, setMyWidgetTarget } from "@/app/features/widgets/widget.service";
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


export async function deleteWidgetAction(input: unknown){
    const parsed = deleteWidgetSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid widget Data"}
    }

    const results = await deleteMyWidget({widgetId: parsed.data.widgetId, pageId: parsed.data.pageId});

    if(results.success){
        refresh();
    }

    return results;
}

export async function setWidgetTargetAction(input: unknown){
     const parsed = setWidgetSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid widget Data"}
    }

    const results = await setMyWidgetTarget(parsed.data);

    if(results.success){
        refresh();
    }

    return results;
}

export async function setWeatherCityAction(input: unknown){
    const parsed = setWeatherCitySchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid widget Data"}
    }

    const results = await setMyWeatherCity(parsed.data);

    if(results.success){
        refresh();
    }

    return results;
}