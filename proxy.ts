import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export default function proxy(request: NextRequest){
  return NextResponse.next()
}