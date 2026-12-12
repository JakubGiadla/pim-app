import { z } from "zod"

export const propertySchema = z.object({
    pageId: z.string().min(1),
    name: z.string().min(1, "Name is required").max(50, "Name is too long"),
    type: z.enum(
        ["TEXT", "NUMBER", "CHECKBOX", "DATE", "STATUS"]
    )
})