import type { PropertyType } from "@/app/generated/prisma/enums"
import { Table, TableBody, TableHeader, TableHead, TableRow, TableCell } from "@/components/ui/table"
import EditableCell from "@/app/features/properties/components/EditableCell"
import PropertyHeader from "@/app/features/properties/components/PropertyHeader"
import DeleteRowButton from "@/app/features/properties/components/DeleteRowButton"

export type PropertyItem = {
    id: string,
    name: string,
    type: PropertyType,
}

export default function DatabaseTable({ properties, rows, pageId }: { properties: PropertyItem[], rows: { id: string, values: Record<string, unknown> }[], pageId: string }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {properties.map((property, index) => (
                        <PropertyHeader
                            key={property.id}
                            pageId={pageId}
                            propertyId={property.id}
                            name={property.name}
                            isFirst={index === 0}
                        />
                    ))}
                    <TableHead className="w-10"><span className="sr-only">Actions</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {rows.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={properties.length + 1}>
                            No rows yet!
                        </TableCell>
                    </TableRow>
                ) : (
                    rows.map((row) => (
                        <TableRow key={row.id}>
                            {properties.map((property) => (
                                <EditableCell key={property.id} value={row.values[property.id]} type={property.type} pageId={pageId} rowId={row.id} propertyId={property.id} />
                            ))}
                            <DeleteRowButton pageId={pageId} rowId={row.id} />
                        </TableRow>
                    ))
                )}
            </TableBody>
        </Table>
    )
}