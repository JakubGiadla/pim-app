import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

const openPaths = ["/login", "/register"];

export default function proxy(request: NextRequest){
  const path = request.nextUrl.pathname;
  const isOpen = openPaths.includes(path);
  const hasCookie = request.cookies.has("session");

  if(path === "/"){
    return NextResponse.redirect(new URL("/home", request.url));
  }

  if(!isOpen && !hasCookie){
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next()
}

export const config = {
  // Mustn't work on: Next files, pictures
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
}