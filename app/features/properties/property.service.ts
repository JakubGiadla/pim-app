import "server-only"
import { requireUser } from "@/app/features/auth/session"
import { findPageforUser} from "@/app/features/pages/page.repository"
import { findPropertiesByPageId } from "./property.repository";

export async function listPropertiesOfMyPage(pageId: string){
    const user = await requireUser();

    const page = await findPageforUser({id: pageId, userId: user.userId});

    if(page === null){
        return {success: false as const, error: "Could not find the page"}
    }

    if(page.type === "DATABASE"){
        const properties = await findPropertiesByPageId(page.id);
        return {success: true as const, properties}
    }

    return {success: false as const, error: "Page is not Database type"}
}
