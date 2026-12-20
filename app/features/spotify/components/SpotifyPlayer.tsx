/// <reference types="spotify-web-playback-sdk" />

"use client"
import { useEffect, useState } from "react"
import { getSpotifyTokenAction } from "../spotify.actions";

export default function SpotifyPlayer() {
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

    useEffect(() => {
        let player: Spotify.Player | null = null;
        let cancelled = false;

        function initPlayer() {
            if(cancelled) return;
            player = new window.Spotify.Player({
                name: "PIM app",
                volume: 0.5,
                getOAuthToken: async (callback) => {
                    const results = await getSpotifyTokenAction();
                    if (results.success) callback(results.token);
                },
            })

            player.addListener("ready", ({ device_id }) => {
                console.log("Spotify player ready, device: ", device_id);
                setStatus("ready");
            })
            player.addListener("not_ready", () => setStatus("loading"));
            player.addListener("initialization_error", ({ message }) => { console.error(message); setStatus("error") });
            player.addListener("authentication_error", ({ message }) => { console.error(message); setStatus("error") });
            player.addListener("account_error", ({ message }) => { console.error(message); setStatus("error") })

            player.connect();
        }


        if (window.Spotify) {
            initPlayer();
        } else {
            window.onSpotifyWebPlaybackSDKReady = initPlayer

            const alreadyAdded = document.querySelector('script[src="https://sdk.scdn.co/spotify-player.js"]')
            if (!alreadyAdded) {
                const script = document.createElement("script")
                script.src = "https://sdk.scdn.co/spotify-player.js"
                script.async = true
                document.body.appendChild(script)
            }
        }

        return () => {
            cancelled = true
            player?.disconnect() 
        }
    }, [])


    if (status === "error") return <p className="text-sm text-muted-foreground">Player unavailable</p>
    if (status === "loading") return <p className="text-sm text-muted-foreground">Loadin player...</p>

    return (
        <p className="text-sm">Ready ✓: choose „PIM app” in Spotify</p>
    )
}