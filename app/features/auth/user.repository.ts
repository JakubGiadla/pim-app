import "server-only"
import { prisma } from "@/app/lib/prisma"

export async function findUserByEmail(email: string){
    return prisma.user.findUnique({
        where: {email}
    })
}

export async function createUser(data: {email: string, passwordHash: string}){
    return prisma.user.create({
        data,
    })
}