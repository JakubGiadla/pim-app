import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { requireUser } from "@/app/features/auth/session";

export async function GET(request: NextRequest){
    await requireUser();    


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
        return NextResponse.redirect(new URL("/home?spotify=denied", request.url));
    }


    if(!code || !state || state !== savedState){
        return NextResponse.redirect(new URL("/home?spotify=error", request.url));
    }

    console.log("Spotify code received");
    return NextResponse.redirect(new URL("/home?spotify=ok", request.url));
}