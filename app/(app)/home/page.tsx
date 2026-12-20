import TestSpotifyComponent from "@/app/features/dashboard/components/TestSpotifyComponent";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <h1>Personal Information Management</h1>
        <a href="/api/spotify/login" className="flex m-5 border-2 border-amber-200">Connect Spotify</a>
        <Suspense fallback={<p>Checking spotify...</p>}>
          <TestSpotifyComponent/>
        </Suspense>
      </main>
    </div>
  );
}