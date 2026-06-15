import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const response = NextResponse.json({ success: true, message: "Logged out successfully" });
    response.headers.set('Set-Cookie', 'token=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax');
    return response;
  } catch (error) {
    console.error("Logout API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
