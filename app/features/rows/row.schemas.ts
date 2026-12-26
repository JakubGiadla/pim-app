import { PropertyType } from "@/app/generated/prisma/enums"
import { z } from "zod"

export const STATUS_OPTIONS = [
    "Not started", "In progress", "Done"
] as const;

export const rowSchema = z.object({
    pageId: z.string().min(1)
})

export const deleteRowSchema = z.object({
    pageId: z.string().min(1),
    rowId: z.string().min(1),
})

export const updateCellSchema = z.object({
    pageId: z.string().min(1),
    rowId: z.string().min(1),
    propertyId: z.string().min(1),
    value: z.union([z.string(), z.boolean()]),
})

export function cellValueSchema(type: PropertyType){
    switch(type){
        case "TEXT": return z.string();
        case "NUMBER": return z.literal("").or(z.coerce.number());
        case "DATE": return z.literal("").or(z.iso.date());
        case "STATUS": return z.enum(STATUS_OPTIONS);
        case "CHECKBOX": return z.boolean();
    }
}