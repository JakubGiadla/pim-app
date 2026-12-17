import { z } from "zod";

export const weatherConfigSchema = z.object({
    name: z.string(),
    lat: z.number(),
    lon: z.number(),
})