"use client"

import { useState } from "react";
import { setWeatherCitySchema } from "@/app/features/widgets/widget.schemas";
import z from "zod";
import { setWeatherCityAction } from "@/app/features/widgets/widget.actions";
import { toast } from "sonner"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";

export default function WeatherCityForm({ pageId, widgetId }: { pageId: string, widgetId: string }) {
    const [errors, setErrors] = useState<{ city?: string[] }>({});

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = { ...Object.fromEntries(new FormData(event.currentTarget)), pageId, widgetId}

        const parsed = setWeatherCitySchema.safeParse(data);

        if (!parsed.success) {
            setErrors(z.flattenError(parsed.error).fieldErrors);
            return;
        }
        setErrors({});

        const results = await setWeatherCityAction(parsed.data);
        if (!results.success) {
            toast.error(results.error);
            return;
        }

    }


    return (
        <form noValidate onSubmit={handleSubmit} className="no-drag flex flex-col gap-2">
            <div className="flex gap-2">
                <Input name="city" placeholder="City" aria-invalid={!!errors.city} />
                <Button type="submit">Set</Button>
            </div>
            <FieldError>{errors.city?.[0]}</FieldError>
        </form>
    )
}