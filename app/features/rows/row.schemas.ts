import { z } from "zod"

export const rowSchema = z.object({
    pageId: z.string().min(1)
})