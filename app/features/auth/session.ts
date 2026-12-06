import "server-only"
import { randomBytes, createHash } from "node:crypto"
import { createSession } from "@/app/features/auth/session.repository";
import { cookies } from 'next/headers'

function hashSessionToken(token: string){
    const tokenHash = createHash("sha256").update(token).digest("hex");
    return tokenHash;
}

export async function createUserSession(userId: string){
    const token = randomBytes(32).toString("base64url");
    const tokenHash = hashSessionToken(token);

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await createSession({tokenHash: tokenHash, userId: userId, expiresAt: expiresAt});
    
    const cookieStore = await cookies();
    cookieStore.set('session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: expiresAt,
        sameSite: 'lax',
        path: '/',
  })

}