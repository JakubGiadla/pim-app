import { z } from "zod"

export const widgetSchema = z.object({
    pageId: z.string().min(1),
    type: z.enum(
        ["DATABASE", "WEATHER", "SPOTIFY"]
    )
});

export const saveLayoutSchema = z.object({
    pageId: z.string().min(1),
    layout: z.array(z.object({
        i: z.string().min(1),
        x: z.int().min(0),
        y: z.int().min(0),
        w: z.int().min(1),
        h: z.int().min(1),
    }),),
});

export const deleteWidgetSchema = z.object({
    pageId: z.string().min(1),
    widgetId: z.string().min(1)
})

export const setWidgetSchema = z.object({
    pageId: z.string().min(1),
    widgetId: z.string().min(1),
    targetPageId: z.string().min(1)
})

export const setWeatherCitySchema = z.object({
    pageId: z.string().min(1),
    widgetId: z.string().min(1),
    city: z.string().trim().min(1,"City is required").max(100),
})
