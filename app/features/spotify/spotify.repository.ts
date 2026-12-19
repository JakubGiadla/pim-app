import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function upsertSpotifyConnection(data: {
    userId: string, accessTokenEncrypted: string, refreshTokenEncrypted: string, expiresAt: Date, scope: string
}){
    const {userId, ...tokens} = data;
    return prisma.spotifyConnection.upsert({
        where: {userId},
        create: {userId, ...tokens},
        update: {...tokens},
    })
}