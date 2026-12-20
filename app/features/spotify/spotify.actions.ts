"use server"

import { getMySpotifyAccessToken } from "./spotify.service"

export async function getSpotifyTokenAction(){
    const token = getMySpotifyAccessToken();
    if(token === null){
        return {success: false as const, error: "Spotify not connected"}
    }
    return {success: true as const, token};
}

