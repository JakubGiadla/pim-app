import "server-only"
import { findPagesByUserId } from "@/app/features/pages/page.repository"
import { requireUser } from "@/app/features/auth/session"

export async function listMyPages(){
    const user = await requireUser();
    
    return await findPagesByUserId(user.userId);
}