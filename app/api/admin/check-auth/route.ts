import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get("admin_session")

    if (!sessionCookie) {
      return NextResponse.json({ authenticated: false })
    }

    // Decode and validate session
    try {
      const sessionData = JSON.parse(
        Buffer.from(sessionCookie.value, "base64").toString()
      )

      // Check if session is valid and not expired (4 hours)
      const fourHoursMs = 4 * 60 * 60 * 1000
      if (sessionData.authenticated && Date.now() - sessionData.timestamp < fourHoursMs) {
        return NextResponse.json({ authenticated: true })
      }
    } catch {
      // Invalid session format
    }

    return NextResponse.json({ authenticated: false })
  } catch {
    return NextResponse.json({ authenticated: false })
  }
}
