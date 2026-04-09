import { NextResponse } from "next/server";
import { serialize } from "cookie";

export async function POST() {
  const cookie = serialize("token", "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });

  const response = NextResponse.json({
    message: "Logout berhasil",
  });

  response.headers.set("Set-Cookie", cookie);

  return response;
}