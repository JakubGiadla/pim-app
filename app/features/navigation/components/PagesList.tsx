import { listMyPages } from "@/app/features/pages/page.service";
import PageItem from "@/app/features/navigation/components/PageItem";

export default async function PagesList(){
    const pages = await listMyPages();

    if(pages.length === 0){
        return (
            <p className="px-2 text-xs text-muted-foreground m-5">No pages yet</p>
        )
    }

    return (
        <>
        {pages.map((page) => (
            <PageItem key={page.id} pageId={page.id} name={page.name} />
        ))}
        </>
    )
}