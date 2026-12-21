/// <reference types="spotify-web-playback-sdk" />

"use client"
import { useEffect, useRef, useState } from "react"
import { getSpotifyTokenAction, playHereAction } from "@/app/features/spotify/spotify.actions";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SpotifyPlayer() {
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const playerRef = useRef<Spotify.Player | null>(null);
    const [playback, setPlayback] = useState<Spotify.PlaybackState | null>(null);
    const [deviceId, setDeviceId] = useState<string | null>(null);

    useEffect(() => {
        let player: Spotify.Player | null = null;
        let cancelled = false;

        function initPlayer() {
            if (cancelled) return;
            player = new window.Spotify.Player({
                name: "PIM app",
                volume: 0.5,
                getOAuthToken: async (callback) => {
                    const results = await getSpotifyTokenAction();
                    if (results.success) callback(results.token);
                },
            })
            playerRef.current = player;

            player.addListener("ready", ({ device_id }) => {
                console.log("Spotify player ready, device: ", device_id);
                setStatus("ready");
                setDeviceId(device_id);
            })
            player.addListener("not_ready", () => setStatus("loading"));
            player.addListener("initialization_error", ({ message }) => { console.error(message); setStatus("error") });
            player.addListener("authentication_error", ({ message }) => { console.error(message); setStatus("error") });
            player.addListener("account_error", ({ message }) => { console.error(message); setStatus("error") })
            player.addListener("player_state_changed", (state) => setPlayback(state));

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
            playerRef.current = null
        }
    }, [])

    async function handlePlayHere() {
        if (deviceId === null) return
        const results = await playHereAction({ deviceId })
        if (!results.success) toast.error(results.error)
    }


    if (status === "error") return <p className="text-sm text-muted-foreground">Player unavailable</p>
    if (status === "loading") return <p className="text-sm text-muted-foreground">Loading player…</p>

    if (playback === null) {
        return (
            <div className="flex flex-col items-start gap-2">
                <p className="text-sm text-muted-foreground">Nothing playing here</p>
                <Button size="sm" className="no-drag" onClick={handlePlayHere}>
                    <Play />
                    Play here
                </Button>
            </div>
        )
    }

    const track = playback.track_window.current_track;

    return (
        <div className="flex items-center gap-3">
            <img src={track.album.images[0]?.url} alt={track.album.name} className="size-14 rounded-md" />
            <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{track.name}</p>
                <p className="truncate text-sm text-muted-foreground">
                    {track.artists.map((artist) => artist.name).join(", ")}
                </p>
                <div className="no-drag mt-1 flex gap-1">
                    <Button variant="ghost" size="icon-sm" onClick={() => playerRef.current?.previousTrack()}>
                        <SkipBack />
                    </Button>
                    <Button variant="ghost" size="icon-sm" onClick={() => playerRef.current?.togglePlay()}>
                        {playback.paused ? <Play /> : <Pause />}
                    </Button>
                    <Button variant="ghost" size="icon-sm" onClick={() => playerRef.current?.nextTrack()}>
                        <SkipForward />
                    </Button>
                </div>
            </div>
        </div>
    )
}