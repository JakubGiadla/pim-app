import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { requireUser } from "@/app/features/auth/session";
import { exchangeCodeForTokens } from "@/app/features/spotify/spotify.api";
import { getSpotifyConfig } from "@/app/features/spotify/spotify.config";
import { saveMySpotifyConnection } from "@/app/features/spotify/spotify.service";

export async function GET(request: NextRequest){
    await requireUser();    
    const { redirectUri } = getSpotifyConfig();

    const code = request.nextUrl.searchParams.get("code");
    const state = request.nextUrl.searchParams.get("state");
    const error = request.nextUrl.searchParams.get("error");

    const cookieStore = await cookies();
    const savedState = cookieStore.get("spotify_oauth_state")?.value;
    cookieStore.delete({
        name: "spotify_oauth_state",
        path: "/api/spotify"
    })

    if(error){
        return NextResponse.redirect(new URL("/home?spotify=denied", redirectUri));
    }


    if(!code || !state || state !== savedState){
        return NextResponse.redirect(new URL("/home?spotify=error", redirectUri));
    }

    const tokens = await exchangeCodeForTokens(code);
    if(tokens === null){
        return NextResponse.redirect(new URL("/home?spotify=error", redirectUri));
    }

  await saveMySpotifyConnection(tokens);

    return NextResponse.redirect(new URL("/home?spotify=ok", redirectUri));
}