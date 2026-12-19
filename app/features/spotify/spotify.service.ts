import "server-only"
import { requireUser } from "@/app/features/auth/session"
import { encryptToken } from "@/app/features/spotify/token.crypto"
import { upsertSpotifyConnection } from "@/app/features/spotify/spotify.repository"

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