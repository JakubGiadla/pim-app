"use server"

import { getMySpotifyAccessToken } from "./spotify.service"

export async function getSpotifyTokenAction(){
    const token = await getMySpotifyAccessToken();
    if(token === null){
        return {success: false as const, error: "Spotify not connected"}
    }
    return {success: true as const, token};
}

