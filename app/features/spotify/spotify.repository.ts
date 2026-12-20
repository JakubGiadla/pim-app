import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function upsertSpotifyConnection(data: {
    userId: string, accessTokenEncrypted: string, refreshTokenEncrypted: string, expiresAt: Date, scope: string
}) {
    const { userId, ...tokens } = data;
    return prisma.spotifyConnection.upsert({
        where: { userId },
        create: { userId, ...tokens },
        update: { ...tokens },
    })
}

export async function findSpotifyConnection(userId: string) {
    return prisma.spotifyConnection.findUnique({
        where: { userId }
    })
}

export async function updateSpotifyTokens({ userId, data }: {
    userId: string,
    data: {
        accessTokenEncrypted: string,
        refreshTokenEncrypted?: string,
        expiresAt: Date,
        scope: string,
    }
}) {
    return prisma.spotifyConnection.update({
        where: { userId },
        data,                               
    })
}

export async function deleteSpotifyConnection(userId: string){
    return prisma.spotifyConnection.deleteMany({
        where: {userId}
    })
}