import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export function proxy(req: any) {
  const { pathname } = req.nextUrl;

  const cookieHeader = req.headers.get("cookie") || "";
  const token = cookieHeader
    .split("; ")
    .find((row: string) => row.startsWith("token="))
    ?.split("=")[1];

  // ✅ kalau sudah login jangan ke login lagi
  if (pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // ❌ kalau belum login dan akses dashboard
  if (pathname.startsWith("/dashboard") && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    if (token) verifyToken(token);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};