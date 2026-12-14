"use client"
import { useState } from "react"
import { TableCell } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { PropertyType } from "@/app/generated/prisma/enums"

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

export default function EditableCell({value, type}: {value: unknown, type: PropertyType}){
    const [edit, setEdit] = useState(false);

    if(edit){
        return (
            <TableCell>
                <Input defaultValue={formatCell(value, type)} autoFocus onBlur={() => setEdit(false)}/>
            </TableCell>
        )
    }

    return (
        <TableCell onClick={() => setEdit(true)}>
            {formatCell(value, type)}
        </TableCell>
    )
}