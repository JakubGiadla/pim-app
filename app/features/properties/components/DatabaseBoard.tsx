import { STATUS_OPTIONS } from "../../rows/row.schemas";
import { formatCell } from "../formatCell";
import type { PropertyItem } from "./DatabaseTable";

export default function DatabaseBoard({ properties, rows }: { properties: PropertyItem[], rows: { id: string, values: Record<string, unknown> }[] }) {
    const titleColumn = properties[0];
    const statusColumn = properties.find((property) => property.type === 'STATUS');

    if (!statusColumn) {
        return <p className="text-sm text-muted-foreground">Add a Status Column to use the Board view.</p>
    }

    return (
        <div className="grid grid-cols-3 gap-4">
            {STATUS_OPTIONS.map((status) => {
                const cards = rows.filter((row) =>
                    formatCell(row.values[statusColumn.id], "STATUS") === status
        )

                return (
                    <div key={status} className="rounded-xl border bg-muted/40 p-3">
                        <p className="mb-2 text-sm font-medium">{status} · {cards.length}</p>
                        <div className="flex flex-col gap-2">
                            {cards.map((row) => (
                                <div key={row.id} className="rounded-lg border bg-card p-2 text-sm">
                                    {formatCell(row.values[titleColumn.id], titleColumn.type) || "Untitled"}
                                </div>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}