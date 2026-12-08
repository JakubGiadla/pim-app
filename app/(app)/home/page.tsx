import { getCurrentUser } from "@/app/features/auth/session";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/app/features/auth/auth.actions";
import { redirect } from 'next/navigation'

async function CurrentUser(){
    const user = await getCurrentUser();
    if(user.success){
        return (
            <div>
                <p>{user.userEmail}</p>
                <form action={logoutAction}>
                    <Button type="submit">Log out</Button>
                </form>
            </div>
        )
    }
    return redirect("/login");
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <h1>Personal Information Management</h1>
        <Suspense fallback={<p>Loading page...</p>}>
            <CurrentUser/>
        </Suspense>
      </main>
    </div>
  );
}