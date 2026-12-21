"use server"

import { deletePropertySchema, propertySchema, renamePropertySchema } from "@/app/features/properties/property.schemas"
import { addPropertyToMyPage, deleteMyProperty, renameMyProperty } from "@/app/features/properties/property.service";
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

export async function renamePropertyAction(input: unknown){
    const parsed = renamePropertySchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Invalid property data"}
    }

    const results = await renameMyProperty(parsed.data);

    if(results.success) refresh();

    return results;
}

export async function deletePropertyAction(input: unknown){
    const parsed = deletePropertySchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, error: "Error deleting property"}
    }

    const results = await deleteMyProperty(parsed.data);

    if(results.success) refresh();

    return results;
}