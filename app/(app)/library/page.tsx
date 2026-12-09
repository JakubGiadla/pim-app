import { requireUser } from "@/app/features/auth/session"
import { Suspense } from "react";

async function LibraryContent(){
    const user = await requireUser();

    return (
        <p>Library of {user.userEmail}</p>
    )
}

export default function Library(){
    return (
        <div>
        <Suspense fallback={<p>Loading...</p>}>
            <LibraryContent/>
        </Suspense>
        </div>
    )
}