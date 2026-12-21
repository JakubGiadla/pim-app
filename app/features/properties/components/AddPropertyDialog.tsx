"use client"

import { useState } from "react"
import { Dialog, DialogTrigger, DialogContent,
     DialogHeader, DialogTitle
    } from "@/components/ui/dialog"
import { addPropertyAction } from "@/app/features/properties/property.actions";
import { propertySchema } from "@/app/features/properties/property.schemas";
import z from "zod";
import { toast } from "sonner"
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { FieldError } from "@/components/ui/field";
import { Plus } from "lucide-react";

export default function AddPropertyDialog({pageId}: {pageId: string}){
    const [open, setOpen] = useState(false);
    const [errors, setErrors] = useState<{name?: string[]}>({});

    async function handleAdd(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        const data = {...Object.fromEntries(new FormData(event.currentTarget)), pageId}

        const parsed = propertySchema.safeParse(data);

        if(!parsed.success){
            setErrors(z.flattenError(parsed.error).fieldErrors);
            return;
        }
        setErrors({});


        const results = await addPropertyAction(parsed.data);
        if(!results.success){
            toast.error(results.error);
            return;
        }

        toast.success("Property added");
        setOpen(false);
    }

    return(
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button/>}><Plus/>Add property</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        New property
                    </DialogTitle>
                </DialogHeader>
                <form noValidate onSubmit={handleAdd} className="flex flex-col gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="property-name">Name</Label>
                        <Input id="property-name" name="name" aria-invalid={!!errors.name}/>
                        <FieldError>{errors.name?.[0]}</FieldError>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="property-type">Type</Label>
                        <select id="property-type" name="type" className="h-9 rounded-md border px-3 text-sm">
                            <option value="TEXT">Text</option>
                            <option value="NUMBER">Number</option>
                            <option value="CHECKBOX">Checkbox</option>
                            <option value="DATE">Date</option>
                            <option value="STATUS">Status</option>
                        </select>
                    </div>
                    <Button type="submit">Add</Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}