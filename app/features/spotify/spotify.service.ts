import "server-only"
import { requireUser } from "@/app/features/auth/session"
import { decryptToken, encryptToken } from "@/app/features/spotify/token.crypto"
import { deleteSpotifyConnection, findSpotifyConnection, updateSpotifyTokens, upsertSpotifyConnection } from "@/app/features/spotify/spotify.repository"
import { refreshAccessToken, transferPlayback } from "@/app/features/spotify/spotify.api"

export async function saveMySpotifyConnection(tokens: {
  accessToken: string, refreshToken: string, expiresIn: number, scope: string
}) {
  const user = await requireUser()

  await upsertSpotifyConnection({
    userId: user.userId,
    accessTokenEncrypted: encryptToken(tokens.accessToken),
    refreshTokenEncrypted: encryptToken(tokens.refreshToken),
    expiresAt: new Date(Date.now() + tokens.expiresIn * 1000),
    scope: tokens.scope,
  })

  return { success: true as const }
}

export async function getMySpotifyAccessToken(){
  const user = await requireUser();
  const connection = await findSpotifyConnection(user.userId);
  if(connection === null) return null;

  if(connection.expiresAt.getTime() > Date.now() + 60_000){
    return decryptToken(connection.accessTokenEncrypted);
  }

  const refreshed = await refreshAccessToken(decryptToken(connection.refreshTokenEncrypted));

  if(refreshed === "invalid_grant"){
    await deleteSpotifyConnection(user.userId);
    return null;
  }

  if(refreshed === null){
    return null;
  }

  await updateSpotifyTokens({
    userId: user.userId,
    data: {
      accessTokenEncrypted: encryptToken(refreshed.accessToken),
      refreshTokenEncrypted: refreshed.refreshToken ? encryptToken(refreshed.refreshToken) : undefined,
      expiresAt: new Date(Date.now() + refreshed.expiresIn * 1000),
      scope: refreshed.scope
    }
  })

  return refreshed.accessToken;
}

export async function isMySpotifyConnected(){
  const user = await requireUser();
  const connection = await findSpotifyConnection(user.userId);
  return connection !== null;
}

export async function playOnMyDevice(deviceId: string) {
  const token = await getMySpotifyAccessToken()
  if (token === null) return { success: false as const, error: "Spotify not connected" }

  const ok = await transferPlayback(token, deviceId)
  if (!ok) return { success: false as const, error: "Could not start playback" }

  return { success: true as const }
}

