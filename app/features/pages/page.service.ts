import "server-only"
import { createPage, findPagesByUserId } from "@/app/features/pages/page.repository"
import { requireUser } from "@/app/features/auth/session"
import type { PageType } from "@/app/generated/prisma/enums";

export async function listMyPages(){
    const user = await requireUser();

    return await findPagesByUserId(user.userId);
}

export async function createMyPage(type: PageType){
    const user = await requireUser();

    const view = type === "DASHBOARD" ? undefined : "TABLE" 
    
    const page = await createPage({userId: user.userId, name: "Untitled", type: type, view: view})

    return {success: true as const, pageId: page.id}
}