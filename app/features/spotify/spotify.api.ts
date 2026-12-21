import "server-only"
import { z } from "zod"
import { getSpotifyConfig } from "@/app/features/spotify/spotify.config";

const tokenResponseSchema = z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_in: z.number(),
    scope: z.string(),
})

export async function exchangeCodeForTokens(code: string) {
    const { clientId, clientSecret, redirectUri } = getSpotifyConfig();
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

    const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${credentials}`
        },
        body: new URLSearchParams({
            grant_type: "authorization_code",
            code: code,
            redirect_uri: redirectUri,
        })
    })

    if (!response.ok) return null;

    const parsed = tokenResponseSchema.safeParse(await response.json());
    if (!parsed.success) return null;

    return {
        accessToken: parsed.data.access_token,
        refreshToken: parsed.data.refresh_token,
        expiresIn: parsed.data.expires_in,
        scope: parsed.data.scope
    }
}

const refreshResponseSchema = z.object({
    access_token: z.string(),
    expires_in: z.number(),
    scope: z.string(),
    refresh_token: z.string().optional(),
})

export async function refreshAccessToken(refreshToken: string) {
    const { clientId, clientSecret } = getSpotifyConfig();

    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

    const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${credentials}`,
        },
        body: new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: refreshToken,
        }),
    })

    if(!response.ok){
        const body = await response.json().catch(() => null);
        if(body?.error === "invalid_grant"){ return "invalid_grant" as const}
        return null;
    }

    const parsed = refreshResponseSchema.safeParse(await response.json());
    if(!parsed.success) return null;


    return {
        accessToken: parsed.data.access_token,
        expiresIn: parsed.data.expires_in,
        scope: parsed.data.scope,
        refreshToken: parsed.data.refresh_token,
    }
}

export async function transferPlayback(accessToken: string, deviceId: string) {
  const response = await fetch("https://api.spotify.com/v1/me/player", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ device_ids: [deviceId], play: true }),
  })
  return response.ok
}
