import "server-only"

export function getSpotifyConfig(){
    const clientId = process.env.SPOTIFY_CLIENT_ID;
    const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
    const redirectUri = process.env.SPOTIFY_REDIRECT_URI;


    if(!clientId || !clientSecret || !redirectUri){
        throw new Error("Missing Spotify environment variable");
    }

    return {clientId, clientSecret, redirectUri};
}

export const SPOTIFY_SCOPES = [
  "streaming",
  "user-read-email",
  "user-read-private",
  "user-read-playback-state",
  "user-modify-playback-state",
].join(" ")