import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function createSession(data: {tokenHash: string, userId: string, expiresAt: Date}){
    return prisma.session.create({
        data,
    })
}