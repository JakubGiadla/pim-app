import type { PropertyType } from "@/app/generated/prisma/enums"
import { formatCell } from "../formatCell";
import type { PropertyItem } from "./DatabaseTable";

export default function DatabaseList({properties, rows}: {properties: PropertyItem[], rows: {id: string, values: Record<string, unknown>}[]}){
    const [titleProperty, ...otherProperties] = properties;

    if(rows.length === 0){
        return <p>No rows yet!</p>
    }
    
    return (
        <ul className="divide-y rounded-md border">
            {rows.map((row) => (
                <li key={row.id} className="p-3">
                    <p className="font-medium">
                        {formatCell(row.values[titleProperty.id], titleProperty.type) || "Untitled"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {otherProperties.map((property) => (
                            <span key={property.id} className="mr-3">
                                {property.name}: {formatCell(row.values[property.id], property.type)}
                            </span>
                        ))}
                    </p>
                </li>
            ))}
        </ul>
    )
}