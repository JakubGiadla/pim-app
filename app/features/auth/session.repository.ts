import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function createSession(data: {tokenHash: string, userId: string, expiresAt: Date}){
    return prisma.session.create({
        data,
    })
}

export async function findSessionByTokenHash(tokenHash: string){
    return prisma.session.findUnique({
        where: {tokenHash: tokenHash},
        include: {user: true}
    })
}

export async function deleteSessionById(id: string){
    return prisma.session.deleteMany({
        where: {
            id: id,
        }
    });
}

export async function deleteSessionByTokenHash(tokenhash: string){
    return prisma.session.deleteMany({
        where: {
            tokenHash: tokenhash,
        }
    })
}

export async function deleteExpiredSessionsByUserId(userId: string){
    return prisma.session.deleteMany({
        where: {
            userId: userId,
            expiresAt: {
                lt: new Date()
            }
        }
    })
}