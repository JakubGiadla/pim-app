import { listMyLibraryPages } from "@/app/features/pages/page.service";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { Suspense } from "react";

async function LibraryContent(){
    // require user is in listmyLibraryPages
    const pages = await listMyLibraryPages();

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Last edited</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {pages.userPages.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={3}>No pages yet</TableCell>
                </TableRow>
                ) : (
                pages.userPages.map((page) => (
                <TableRow key={page.id}>
                    <TableCell>
                        <Link href={`/pages/${page.id}`}>{page.name}</Link>
                    </TableCell>
                    <TableCell>
                        {page.type}
                    </TableCell>
                    <TableCell>
                        {page.lastEditedAt.toLocaleString("en-GB", {
                            dateStyle: "medium",
                            timeStyle: "short",
                            timeZone: "Europe/Warsaw"
                        })}
                    </TableCell>
                </TableRow>
                ))
                )}
            </TableBody>
        </Table>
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