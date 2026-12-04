'use client'
import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { z } from "zod"
import { registerSchema } from "@/app/features/auth/auth.schemas"
import { registerUserAction } from "@/app/features/auth/auth.actions"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function RegisterForm(){
  const [errors, setErrors] = useState<{email?: string[], password?: string[], confirmPassword?: string[]}>({});
  const router = useRouter();

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget));
      const parsed = registerSchema.safeParse(data);

      if(!parsed.success){
        setErrors(z.flattenError(parsed.error).fieldErrors);
        return;
      }
      setErrors({});
      
      const userResult = await registerUserAction(parsed.data);

      if(!userResult.success){
        setErrors(userResult.fieldErrors);
        return;
      }

        toast.success("Registered successfully");
        router.push("/login");
      
    }

    return (
        <form noValidate id="RegisterForm" onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-6">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        name="email"
                        aria-invalid={!!errors.email}
                      />
                      <FieldError>{errors.email?.[0]}</FieldError>
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                      </div>
                      <Input id="password" type="password" required name="password" aria-invalid={!!errors.password}/>
                        <FieldError>{errors.password?.[0]}</FieldError>
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                      </div>
                        <Input id="confirmPassword" type="password" required name="confirmPassword" aria-invalid={!!errors.confirmPassword}/>
                        <FieldError>{errors.confirmPassword?.[0]}</FieldError>
                      </div>
                    </div>
                </form>
    )
}