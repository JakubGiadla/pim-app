import type { PropertyType } from "@/app/generated/prisma/enums"
import { Table, TableBody, TableHeader, TableHead, TableRow, TableCell } from "@/components/ui/table"

type PropertyItem = {
    id: string,
    name: string,
    type: PropertyType,
}


export default function DatabaseTable({properties}: {properties: PropertyItem[]}){
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {properties.map((property) => (
                        <TableHead key={property.id}>
                            {property.name}
                        </TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell colSpan={properties.length}>
                        No rows yet!
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    )
}