import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomBytes } from "crypto";
import { requireUser } from "@/app/features/auth/session";
import { getSpotifyConfig, SPOTIFY_SCOPES } from "@/app/features/spotify/spotify.config";

export async function GET(){
    await requireUser();
    const {clientId, redirectUri} = getSpotifyConfig();

    const state = randomBytes(16).toString("hex");
    const cookieStore = await cookies();
    cookieStore.set("spotify_oauth_state", state, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60*10,
        path: "/api/spotify"
    })


    const params = new URLSearchParams({
        response_type: "code",
        client_id: clientId,
        scope: SPOTIFY_SCOPES,
        redirect_uri: redirectUri,
        state: state,
    })

    return NextResponse.redirect(`https://accounts.spotify.com/authorize?${params}`)
}