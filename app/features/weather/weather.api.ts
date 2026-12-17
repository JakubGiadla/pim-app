import { cacheLife } from "next/cache";
import "server-only"
import { z } from "zod"

const geoCodingSchema = z.object({
    results: z.array(z.object({
        name: z.string(),
        latitude: z.number(),
        longitude: z.number(),
    })).optional(),
})

export async function findCity(cityName: string){
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=pl`

    const response = await fetch(url);
    if(!response.ok) return null;

    const parsed = geoCodingSchema.safeParse(await response.json());
    if(!parsed.success) return null;

    const city = parsed.data.results?.[0];
    if(!city) return null;

    return {name: city.name, lat: city.latitude, lon: city.longitude}
}

const forecastSchema = z.object({
    current: z.object({
        temperature_2m: z.number(),
        weather_code: z.number(),
    }),
})

export async function getWeather(lat: number, lon: number){
    "use cache"
    cacheLife("hours");

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`

    const response = await fetch(url);

    if(!response.ok) return null;

    const parsed = forecastSchema.safeParse(await response.json());
    if(!parsed.success) return null;

    return {temperature: parsed.data.current.temperature_2m, code: parsed.data.current.weather_code}
}