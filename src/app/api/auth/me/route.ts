import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function GET(req: any) {
  try {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const decoded: any = verifyToken(token);

    return NextResponse.json({
      user: decoded,
    });
  } catch (error) {
    return NextResponse.json({ message: "Invalid token" }, { status: 401 });
  }
}