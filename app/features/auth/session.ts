import "server-only"
import { randomBytes, createHash } from "node:crypto"
import { createSession, deleteExpiredSessionsByUserId, deleteSessionById, deleteSessionByTokenHash, findSessionByTokenHash } from "@/app/features/auth/session.repository";
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

function hashSessionToken(token: string){
    const tokenHash = createHash("sha256").update(token).digest("hex");
    return tokenHash;
}

export async function createUserSession(userId: string){
    const token = randomBytes(32).toString("base64url");
    const tokenHash = hashSessionToken(token);
    await deleteExpiredSessionsByUserId(userId);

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

export async function getCurrentUser(){
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;
    
    if(!token){
        return {success: false as const, error: "No token"}
    }

    const hashToken = hashSessionToken(token);
    const session = await findSessionByTokenHash(hashToken);
    
    if(!session){
        return {success: false as const, error: "No token"}
    }

    if(session.expiresAt < new Date()){
        await deleteSessionById(session.id);
        return {success: false as const, error: "Session is expired"}
    }

    return {success: true as const, userId: session.userId, userEmail: session.user.email};
}

export async function deleteCurrentSession(){
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;

    if(!token){
        return;
    }

    const hashToken = hashSessionToken(token);

    await deleteSessionByTokenHash(hashToken);
    
    cookieStore.delete("session");

    return;
}

export async function requireUser(){
    const result = await getCurrentUser();

    if(!result.success){
        redirect("/login")
    }

    return result;
}