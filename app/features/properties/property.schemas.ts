import { z } from "zod"

export const propertySchema = z.object({
    pageId: z.string().min(1),
    name: z.string().trim().min(1, "Name is required").max(50, "Name is too long"),
    type: z.enum(
        ["TEXT", "NUMBER", "CHECKBOX", "DATE", "STATUS"]
    )
})

export const renamePropertySchema = z.object({
    pageId: z.string().min(1),
    propertyId: z.string().min(1),
    name: z.string().trim().min(1, "Name is required").max(50, "Name is too long")
})

export const deletePropertySchema = z.object({
    pageId: z.string().min(1),
    propertyId: z.string().min(1)
})

