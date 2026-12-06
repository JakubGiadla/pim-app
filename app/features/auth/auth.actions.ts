"use server"
import { z } from "zod"
import { loginSchema, registerSchema } from "@/app/features/auth/auth.schemas"
import { loginUser, registerUser } from "@/app/features/auth/auth.service"
import { createUserSession, deleteCurrentSession } from "@/app/features/auth/session";
import { redirect } from 'next/navigation'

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

export async function loginUserAction(input: unknown){
    const parsed = loginSchema.safeParse(input);

    if(!parsed.success){
        return {success: false as const, fieldErrors: z.flattenError(parsed.error).fieldErrors}
    }

    const results = await loginUser({email: parsed.data.email, password: parsed.data.password})

    if(!results.success){
        return {success: false as const, fieldErrors: {password: [results.error]}}
    }

    await createUserSession(results.userId);

    return {success: true as const, userEmail: parsed.data.email}
}

export async function logoutAction(){
    await deleteCurrentSession();
    redirect("/login");
}
