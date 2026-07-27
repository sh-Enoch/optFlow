import { NextRequest, NextResponse } from "next/server";

const protected_routes = ["/dashboard", "/profile", "/settings"];

export function proxy(request: NextRequest) {
  const access_token = request.cookies.get("access_token")?.value;
  const current_path = request.nextUrl.pathname;

  const is_protected = protected_routes.some((route) =>
    current_path.startsWith(route)
  );

  if (!access_token && is_protected) {
    const login_url = new URL("/login", request.url);
    return NextResponse.redirect(login_url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*"],
};
