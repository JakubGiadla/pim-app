import TrashPageAction from "@/app/features/pages/components/TrashPageAction";
import { listMyTrashedPages } from "@/app/features/pages/page.service"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Suspense } from "react";

async function TrashContent() {
    const pages = await listMyTrashedPages();

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Deleted</TableHead>
                    <TableHead></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {pages.userTrashedPages.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={4}>No deleted pages yet</TableCell>
                    </TableRow>
                ) : (
                    pages.userTrashedPages.map((page) => (
                        <TableRow key={page.id}>
                            <TableCell>
                                {page.name}
                            </TableCell>
                            <TableCell>
                                {page.type}
                            </TableCell>
                            <TableCell>
                                {page.deletedAt?.toLocaleString("en-GB", {
                            dateStyle: "medium",
                            timeStyle: "short",
                            timeZone: "Europe/Warsaw"
                        })}
                            </TableCell>
                            <TableCell>
                                <TrashPageAction pageId={page.id}/>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    )
}

export default function Trash() {
    return (
        <div>
            <Suspense fallback={<p>Loading...</p>}>
                <TrashContent/>
            </Suspense>
        </div>
    )
}

const wrong: number = "something";