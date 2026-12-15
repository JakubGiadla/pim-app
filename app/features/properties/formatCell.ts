import type { PropertyType } from "@/app/generated/prisma/enums";

export function formatCell(value: unknown, type: PropertyType): string {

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