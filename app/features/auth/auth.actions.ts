"use server"
import { z } from "zod"
import { registerSchema } from "@/app/features/auth/auth.schemas"
import { registerUser } from "@/app/features/auth/auth.service"

export async function registerUserAction(input: unknown){
    const parsed = registerSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, fieldErrors: z.flattenError(parsed.error).fieldErrors}
    }

    const results = await registerUser({email: parsed.data.email, password: parsed.data.password});

    if(!results.success){
        return {success: false as const, fieldErrors: {email: [results.error]}}
    }

    return {success: true as const, userEmail: parsed.data.email}
}
