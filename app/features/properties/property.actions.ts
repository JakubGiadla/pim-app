"use server"

import { propertySchema } from "./property.schemas"
import { addPropertyToMyPage } from "./property.service";
import { refresh } from "next/cache";


export async function addPropertyAction(input: unknown){
    const parsed = propertySchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid property data"}
    }

    const results = await addPropertyToMyPage(parsed.data);
    if(results.success) refresh();

    return results;
}