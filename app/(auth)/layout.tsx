
export default function AuthLayout({children}: {children: React.ReactNode}){
    return (
        <div className="flex min-h-screen justify-center items-center dark:bg-black">
            {children}
        </div>
    )
}