"use server"

import { z } from "zod";
import { getMySpotifyAccessToken, playOnMyDevice } from "@/app/features/spotify/spotify.service"

export async function getSpotifyTokenAction(){
    const token = await getMySpotifyAccessToken();
    if(token === null){
        return {success: false as const, error: "Spotify not connected"}
    }
    return {success: true as const, token};
}

const playHereSchema = z.object({ deviceId: z.string().min(1) })

export async function playHereAction(input: unknown) {
  const parsed = playHereSchema.safeParse(input)
  if (!parsed.success) return { success: false as const, error: "Invalid device" }

  return await playOnMyDevice(parsed.data.deviceId)
}

