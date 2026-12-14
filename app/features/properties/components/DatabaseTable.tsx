import type { PropertyType } from "@/app/generated/prisma/enums"
import { Table, TableBody, TableHeader, TableHead, TableRow, TableCell } from "@/components/ui/table"
import EditableCell from "./EditableCell"

type PropertyItem = {
    id: string,
    name: string,
    type: PropertyType,
}

export default function DatabaseTable({properties, rows}: {properties: PropertyItem[], rows: {id: string, values: Record<string, unknown>}[]}){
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
                    {rows.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={properties.length}>
                        No rows yet!
                    </TableCell>
                </TableRow>
                ) : (
                rows.map((row) => (
                <TableRow key={row.id}>
                    {properties.map((property) => (
                            <EditableCell key={property.id} value={row.values[property.id]} type={property.type}/>
                    ))}
                </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    )
}