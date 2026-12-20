import { Suspense } from "react";
import { getMySpotifyAccessToken } from "../../spotify/spotify.service";


export default async function TestSpotifyComponent(){
    const token = await getMySpotifyAccessToken();

    return (
            <p>{token ? "Spotify: connected ✓" : "Spotify: not connected"}</p>
    )
}