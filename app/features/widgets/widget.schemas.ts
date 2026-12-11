import { z } from "zod"

export const widgetSchema = z.object({
    pageId: z.string(),
    type: z.enum(
        ["DATABASE", "WEATHER", "SPOTIFY"]
    )
});