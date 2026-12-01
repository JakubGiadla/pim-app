import AuthCard from "@/app/features/auth/components/AuthCard";
import Link from "next/link";
import LoginForm from "@/app/features/auth/components/LoginForm";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <AuthCard title="Login to your account"
    description="Enter your email below to login to your account"
    corner={<Link href={'/register'}>Sign Up</Link>}
    footer={<Button type="submit" form="LoginForm" className='w-full'>Login</Button>}
    >
       <LoginForm/>
    </AuthCard>
  );
}
