import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/saved-jobs/:path*", "/applications/:path*", "/profile/:path*"],
};
