import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(
  request: NextRequest
) {

  const token = request.cookies.get("token");

  const protectedRoutes = [
    "/dashboard",
    "/employees",
    "/rooms",
    "/devices",
  ];

  const isProtected = protectedRoutes.some(
    (route) =>
      request.nextUrl.pathname.startsWith(route)
  );

  if (isProtected && !token) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/employees/:path*", "/rooms/:path*", "/devices/:path*"],
};