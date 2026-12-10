import { getMyPage } from "@/app/features/pages/page.service";
import { Suspense } from "react";

export default function Page({params}: {params: Promise<{id: string}>}){
    return(
        <Suspense fallback={<p>Loading...</p>}>
            <PageContent params={params}/>
        </Suspense>
    )
}

async function PageContent({params}: {params: Promise<{id: string}>}){
    const { id } = await params;
    const page = await getMyPage(id);
    return (
        <div>
            <h1>{page.pageName}</h1>
           <p>
            {page.pageType === "DASHBOARD"
                ? "Dashboard: here will be widget grid"
                : `Database: view ${page.pageView}`
            }
           </p>
        </div>
    )
}