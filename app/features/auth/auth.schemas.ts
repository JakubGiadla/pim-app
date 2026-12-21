import { z } from "zod"

export const loginSchema = z.object({
    email: z.email("That's not an email"),
    password: z.string().min(1, "Password mustn't be empty"),
})

export const registerSchema = z.object({
    email: z.email("That's not an email"),
    password: z.string().min(8,"Password must have at least 8 characters").max(72, "Password must have at most 72 characters"),
    confirmPassword: z.string()
}).refine((d) => d.password === d.confirmPassword, {
    error: "The passwords did not match",
    path: ['confirmPassword']
})

export type Login = z.infer<typeof loginSchema>;
export type Register = z.infer<typeof registerSchema>;
// email: string, password: string, confirmPassword: string