"use client"
import { useOptimistic, useState, useTransition } from "react"
import { TableCell } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { PropertyType } from "@/app/generated/prisma/enums"
import { updateCellAction } from "../../rows/row.actions"
import { toast } from "sonner"
import { STATUS_OPTIONS } from "../../rows/row.schemas"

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

function inputTypeFor(type: PropertyType): string {
    switch (type) {
        case "NUMBER": return "number";
        case "DATE": return "date";
        default: return "text";
    }
}

export default function EditableCell({ value, type, pageId, rowId, propertyId }: { value: unknown, type: PropertyType, pageId: string, rowId: string, propertyId: string }) {
    const [edit, setEdit] = useState(false);
    const [shownValue, setShownValue] = useOptimistic(formatCell(value, type))
    const [, startTransition] = useTransition();

    function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
        const newValue = event.currentTarget.value;

        setEdit(false);

        save(newValue);


    }

    function save(newValue: string | boolean) {
        if (formatCell(newValue, type) === formatCell(value, type)) return;

        startTransition(async () => {
            setShownValue(formatCell(newValue, type));

            const results = await updateCellAction({ pageId: pageId, rowId: rowId, propertyId: propertyId, value: newValue });

            if (!results.success) {
                toast.error(results.error);
            }
        })
    }

    if (edit && type === "STATUS") {
        return (
            <TableCell className="h-13">
                <select
                    className="h-9 rounded-md border px-3 text-sm"
                    defaultValue={formatCell(value, type)}
                    autoFocus
                    onChange={(event) => {
                        setEdit(false)
                        save(event.currentTarget.value)
                    }}
                    onBlur={() => setEdit(false)}
                >
                    {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </TableCell>
        )
    }

    if (edit) {
        return (
            <TableCell className="h-13">
                <Input defaultValue={formatCell(value, type)} autoFocus onBlur={handleBlur} type={inputTypeFor(type)} />
            </TableCell>
        )
    }

    if (type === "CHECKBOX") {
        return (
            <TableCell className="h-13">
                <input
                    type="checkbox"
                    className="size-4 cursor-pointer"
                    checked={shownValue === "✓"}
                    onChange={(event) => save(event.currentTarget.checked)}
                />
            </TableCell>
        )
    }

    return (
        <TableCell onClick={() => setEdit(true)} className="h-13 cursor-pointer">
            {shownValue}
        </TableCell>
    )
}