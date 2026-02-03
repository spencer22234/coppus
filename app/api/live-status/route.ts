import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const response = await fetch("https://kick.com/api/v2/channels/c0ppus", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      return NextResponse.json({ isLive: false }, { status: 200 })
    }

    const data = await response.json()
    const isLive = data?.livestream?.is_live || false

    return NextResponse.json({ isLive }, { status: 200 })
  } catch (error) {
    console.error("Error checking live status:", error)
    return NextResponse.json({ isLive: false }, { status: 200 })
  }
}
