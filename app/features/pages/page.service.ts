import "server-only"
import { createPage, deletePageForever, findLibraryPages, findPageforUser, findPagesByUserId, findTrashedPageForUser, findTrashedPages, movePageToTrash, restorePage, touchPage, updatePageName, updatePageView } from "@/app/features/pages/page.repository"
import { requireUser } from "@/app/features/auth/session"
import type { PageType, ViewType } from "@/app/generated/prisma/enums";
import { notFound } from "next/navigation";

export async function listMyPages(){
    const user = await requireUser();

    return await findPagesByUserId(user.userId);
}

export async function createMyPage(type: PageType){
    const user = await requireUser();

    const view = type === "DASHBOARD" ? undefined : "TABLE" 
    
    const properties = type === "DATABASE" ? [ { name: "Name", type: "TEXT" as const, position: 0 } ] : undefined

    const page = await createPage({userId: user.userId, name: "Untitled", type: type, view: view, properties: properties})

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

export async function changeViewOfMyPage({pageId, view}: {pageId: string, view: ViewType}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }


    if(page.type !== "DATABASE"){
        return {success: false as const, error: "Page is not database type"}
    }

    await updatePageView({pageId: pageId, view: view});

    return {success: true as const}
}

export async function renameMyPage({pageId, name}: {pageId: string, name: string}){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    await updatePageName({pageId, name});
    await touchPage(pageId);

    return {success: true as const};
}

export async function trashMyPage(pageId: string){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    await movePageToTrash(pageId);

    return {success: true as const};
}

export async function listMyTrashedPages(){
    const user = await requireUser();

    const pages = await findTrashedPages(user.userId);

    return {success: true as const, userTrashedPages: pages}
}

export async function restoreMyPage(pageId: string){
    const user = await requireUser();

    const page = await findTrashedPageForUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    await restorePage(pageId);

    return {success: true as const}
}

export async function deleteMyPageForever(pageId: string){
    const user = await requireUser();

    const page = await findTrashedPageForUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    await deletePageForever(pageId);

    return {success: true as const};
}