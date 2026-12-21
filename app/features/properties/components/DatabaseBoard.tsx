import { STATUS_OPTIONS } from "../../rows/row.schemas";
import { formatCell } from "../formatCell";
import BoardDnd from "@/app/features/properties/components/BoardDnd";
import type { PropertyItem } from "./DatabaseTable";

export default function DatabaseBoard({ properties, rows, pageId}: { properties: PropertyItem[], rows: { id: string, values: Record<string, unknown> }[]; pageId: string }) {
    const titleColumn = properties[0];
    const statusColumn = properties.find((property) => property.type === 'STATUS');

    if (!statusColumn) {
        return <p className="text-sm text-muted-foreground">Add a Status Column to use the Board view.</p>
    }

    const columns = STATUS_OPTIONS.map((status) => ({
        status,
        cards: rows
            .filter((row) => formatCell(row.values[statusColumn.id], "STATUS") === status)
            .map((row) => ({
                id: row.id,
                title: formatCell(row.values[titleColumn.id], titleColumn.type) || "Untitled",
            })),
    }))

    return <BoardDnd pageId={pageId} statusPropertyId={statusColumn.id} columns={columns} />
}