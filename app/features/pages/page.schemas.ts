import { z } from "zod"

// Calendar view is out of scope, so only the implemented views are accepted (ViewType in Prisma also has CALENDAR).
const IMPLEMENTED_VIEWS = ["TABLE", "LIST", "BOARD"] as const;

export const pageSchema = z.object({
    type: z.enum(
        ["DASHBOARD", "DATABASE"]
    )
})

export const changeViewSchema = z.object({
    pageId: z.string().min(1),
    view: z.enum(IMPLEMENTED_VIEWS)
})

export const renamePageSchema = z.object({
    pageId: z.string().min(1),
    name: z.string().trim().min(1, "Name is required").max(100, "Name is too long!")
})

export const trashPageSchema = z.object({
    pageId: z.string().min(1)
})


export type CreatePageInput = z.infer<typeof pageSchema>;
// page: enum DASHBOARD or DATABASE