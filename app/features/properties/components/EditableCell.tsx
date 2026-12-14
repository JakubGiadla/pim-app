"use client"
import { useOptimistic, useState, useTransition } from "react"
import { TableCell } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { PropertyType } from "@/app/generated/prisma/enums"
import { updateCellAction } from "../../rows/row.actions"
import { toast } from "sonner"

function formatCell(value: unknown, type: PropertyType): string {

    if (value === undefined || value === null || value === "") {
        return type === "STATUS" ? "Not started" : ""
    }

    switch (type) {
        case "CHECKBOX":
            return value === true ? "✓" : ""
        case "TEXT":
        case "NUMBER":
        case "DATE":
        case "STATUS":
            return String(value);
    }
}

export default function EditableCell({ value, type, pageId, rowId, propertyId }: { value: unknown, type: PropertyType, pageId: string, rowId: string, propertyId: string }) {
    const [edit, setEdit] = useState(false);
    const [shownValue, setShownValue] = useOptimistic(formatCell(value, type))
    const [, startTransition] = useTransition();

    function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
        const newValue = event.currentTarget.value;

        setEdit(false);

        if (newValue === formatCell(value, type)) return;

        startTransition(async () => {
            setShownValue(newValue);

            const results = await updateCellAction({ pageId: pageId, rowId: rowId, propertyId: propertyId, value: newValue });

            if (!results.success) {
                toast.error(results.error);
            }
        })
    }

    if (edit) {
        return (
            <TableCell>
                <Input defaultValue={formatCell(value, type)} autoFocus onBlur={handleBlur} />
            </TableCell>
        )
    }

    return (
        <TableCell onClick={() => setEdit(true)}>
            {shownValue}
        </TableCell>
    )
}