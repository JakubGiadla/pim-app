import "server-only"
import { z } from "zod"
import { getSpotifyConfig } from "./spotify.config";

const tokenResponseSchema = z.object({
  access_token: z.string(),
  refresh_token: z.string(),
  expires_in: z.number(),
  scope: z.string(),
})

export async function exchangeCodeForTokens(code: string){
    const {clientId, clientSecret, redirectUri} = getSpotifyConfig();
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

    if(!response.ok) return null;

    const parsed = tokenResponseSchema.safeParse(await response.json());
    if(!parsed.success) return null;

    return {
        accessToken: parsed.data.access_token,
        refreshToken: parsed.data.refresh_token,
        expiresIn: parsed.data.expires_in,
        scope: parsed.data.scope
    }
}
