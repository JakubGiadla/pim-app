import { z } from "zod"

export const pageSchema = z.object({
    type: z.enum(
        ["DASHBOARD", "DATABASE"]
    )
})

export type CreatePageInput = z.infer<typeof pageSchema>;
// page: enum DASHBOARD or DATABASE