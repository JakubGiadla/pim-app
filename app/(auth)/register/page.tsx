import AuthCard from "@/app/features/auth/components/AuthCard";
import Link from "next/link";
import RegisterForm from "@/app/features/auth/components/RegisterForm";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <AuthCard title="Register your account"
    description="Enter your email below to register your account"
    corner={<Link href={'/login'}>Login</Link>}
    footer={<Button type="submit" form="RegisterForm" className='w-full'>Register</Button>}
    >
       <RegisterForm/>
    </AuthCard>
  );
}
