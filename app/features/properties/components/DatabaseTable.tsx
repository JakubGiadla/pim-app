import type { PropertyType } from "@/app/generated/prisma/enums"
import { Table, TableBody, TableHeader, TableHead, TableRow, TableCell } from "@/components/ui/table"

type PropertyItem = {
    id: string,
    name: string,
    type: PropertyType,
}

function formatCell(value: unknown, type: PropertyType): string{

    if(value === undefined || value === null || value === ""){
        return type === "STATUS" ? "Not started" : ""
    }

    switch(type){
        case "CHECKBOX":
            return value === true ? "✓" : ""
        case "TEXT":
        case "NUMBER":
        case "DATE":
        case "STATUS":
            return String(value);
    }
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
                        <TableCell key={property.id}>{formatCell(row.values[property.id], property.type)}</TableCell>
                    ))}
                </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    )
}