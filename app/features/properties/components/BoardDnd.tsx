"use client"

import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react"
import { toast } from "sonner"
import { updateCellAction } from "@/app/features/rows/row.actions"
import { useOptimistic, useTransition } from "react"

type BoardColumn = { status: string, cards: { id: string, title: string }[] }

export default function BoardDnd({ pageId, statusPropertyId, columns }: {
    pageId: string, statusPropertyId: string, columns: BoardColumn[]
}) {

    const [, startTransition] = useTransition()
    const [shownColumns, moveCard] = useOptimistic(
        columns,
        (current, move: { rowId: string, to: string }) => {
            const card = current.flatMap((column) => column.cards).find((c) => c.id === move.rowId)
            if (!card) return current

            return current.map((column) => ({
                status: column.status,
                cards: column.status === move.to
                    ? [...column.cards.filter((c) => c.id !== move.rowId), card]   // dołóż na koniec
                    : column.cards.filter((c) => c.id !== move.rowId),             // usuń z innych
            }))
        }
    )

    function handleMove(rowId: string, newStatus: string) {
        const currentStatus = shownColumns.find((column) => column.cards.some((card) => card.id === rowId))?.status
        if (currentStatus === newStatus) return

        startTransition(async () => {
            moveCard({ rowId, to: newStatus })
            const results = await updateCellAction({ pageId, rowId, propertyId: statusPropertyId, value: newStatus })
            if (!results.success) toast.error(results.error)
        })
    }

    return (
        <DragDropProvider
            onDragEnd={(event) => {
                if (event.canceled) return
                const rowId = event.operation.source?.id
                const newStatus = event.operation.target?.id
                if (!rowId || !newStatus) return
                handleMove(String(rowId), String(newStatus))
            }}
        >
            <div className="grid grid-cols-3 gap-4">
                {shownColumns.map((column) => (
                    <Column key={column.status} column={column} />
                ))}
            </div>
        </DragDropProvider>
    )
}

function Column({ column }: { column: BoardColumn }) {
    const { ref, isDropTarget } = useDroppable({ id: column.status })

    return (
        <div ref={ref} className={`rounded-xl border bg-muted/40 p-3 ${isDropTarget ? "ring-2 ring-primary" : ""}`}>
            <p className="mb-2 text-sm font-medium">{column.status} · {column.cards.length}</p>
            <div className="flex min-h-10 flex-col gap-2">
                {column.cards.map((card) => (
                    <Card key={card.id} id={card.id} title={card.title} />
                ))}
            </div>
        </div>
    )
}

function Card({ id, title }: { id: string, title: string }) {
    const { ref, isDragging } = useDraggable({ id })

    return (
        <div ref={ref} className={`cursor-grab rounded-lg border bg-card p-2 text-sm ${isDragging ? "opacity-50" : ""}`}>
            {title}
        </div>
    )
}