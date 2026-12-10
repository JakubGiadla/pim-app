import "server-only"
import { createPage, findLibraryPages, findPageforUser, findPagesByUserId } from "@/app/features/pages/page.repository"
import { requireUser } from "@/app/features/auth/session"
import type { PageType } from "@/app/generated/prisma/enums";
import { notFound } from "next/navigation";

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

export async function getMyPage(id: string){
    const user = await requireUser();

    const page = await findPageforUser({id: id, userId: user.userId});

    if(page === null){
        notFound();
    }

    return {success: true as const, pageName: page.name, pageType: page.type, pageView: page.view}
}

export async function listMyLibraryPages(){
    const user = await requireUser();

    const pages = await findLibraryPages(user.userId);

    return {success: true as const, userPages: pages}
}