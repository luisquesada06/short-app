import { NextRequest, NextResponse }
  from "next/server";

import { verifyToken }
  from "@/lib/auth";

export function proxy(
  req: NextRequest
) {

  const token =
    req.cookies.get("token")
      ?.value;

  const isLoginPage =
    req.nextUrl.pathname ===
    "/login";

  const isRegisterPage =
    req.nextUrl.pathname ===
    "/register";

  if (
    token &&
    (
      isLoginPage ||
      isRegisterPage
    )
  ) {

    return NextResponse.redirect(
      new URL(
        "/dashboard",
        req.url
      )
    );
  }

  if (
    req.nextUrl.pathname.startsWith(
      "/dashboard"
    )
  ) {

    if (!token) {

      return NextResponse.redirect(
        new URL(
          "/login",
          req.url
        )
      );
    }

    const payload =
      verifyToken(token);

    if (!payload) {

      return NextResponse.redirect(
        new URL(
          "/login",
          req.url
        )
      );
    }
  }

  return NextResponse.next();
}

export const config = {

  matcher: [
    "/dashboard/:path*",
    "/login",
    "/register",
  ],
};