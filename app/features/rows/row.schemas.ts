import { z } from "zod"

export const rowSchema = z.object({
    pageId: z.string().min(1)
})

export const updateCellSchema = z.object({
    pageId: z.string().min(1),
    rowId: z.string().nonempty(),
    propertyId: z.string().nonempty(),
    value: z.string(),
})