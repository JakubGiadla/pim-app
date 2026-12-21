"use client"

import { useOptimistic, useState, useTransition } from "react"
import { deletePropertyAction, renamePropertyAction } from "@/app/features/properties/property.actions"
import { toast } from "sonner"
import { AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction, AlertDialog } from "@/components/ui/alert-dialog"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { TableHead } from "@/components/ui/table"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function PropertyHeader({ pageId, propertyId, name, isFirst }: {
  pageId: string, propertyId: string, name: string, isFirst: boolean
}) {
  const [edit, setEdit] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [shownName, setShownName] = useOptimistic(name)
  const [, startTransition] = useTransition()

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    const newName = event.currentTarget.value.trim();
    setEdit(false);

    if(newName === "" || newName === name) return;
    startTransition(async () => {
        setShownName(newName);
        const results = await renamePropertyAction({propertyId, pageId, name: newName});
        if (!results.success) toast.error(results.error);
    })


  }

  async function handleDelete() {
    const results = await deletePropertyAction({ pageId, propertyId })
    if (!results.success) toast.error(results.error)
  }

  if (edit) {
    return (
      <TableHead>
        <Input defaultValue={name} autoFocus onBlur={handleBlur} className="h-8"
          onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur() }} />
      </TableHead>
    )
  }

  return (
    <TableHead>
      <div className="flex items-center justify-between gap-1">
        <span>{shownName}</span>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon-xs" />}>
            <MoreHorizontal />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" finalFocus={false}>
            <DropdownMenuItem onClick={() => setEdit(true)}>
              <Pencil /> Rename
            </DropdownMenuItem>
            {!isFirst && (
              <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
                <Trash2 /> Delete column
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete column „{shownName}”?</AlertDialogTitle>
            <AlertDialogDescription>
              Values in this column will no longer be visible. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TableHead>
  )
}