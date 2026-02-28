import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// Admin credentials - stored server-side only
const ADMIN_PASSWORD = "Onzki777$"
const ADMIN_SECRET_PHRASE = "Onzki777"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { password, secretPhrase } = body

    // Validate credentials
    if (password === ADMIN_PASSWORD && secretPhrase === ADMIN_SECRET_PHRASE) {
      // Create a simple session token
      const sessionToken = Buffer.from(
        JSON.stringify({ authenticated: true, timestamp: Date.now() })
      ).toString("base64")

      // Set HTTP-only cookie
      const cookieStore = await cookies()
      cookieStore.set("admin_session", sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 4, // 4 hours
        path: "/",
      })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 })
  } catch {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 })
  }
}
