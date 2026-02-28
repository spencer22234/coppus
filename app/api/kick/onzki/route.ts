import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Kick API v2 endpoint for channel data
    const res = await fetch("https://kick.com/api/v2/channels/onzki", {
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; OnzkiBot/1.0)",
      },
      next: { revalidate: 30 }, // Cache for 30 seconds
    })

    if (!res.ok) {
      return NextResponse.json({
        isLive: false,
        thumbnail: null,
        viewerCount: 0,
      })
    }

    const data = await res.json()

    // Extract livestream data if available
    const livestream = data.livestream
    const isLive = livestream !== null
    const thumbnail = livestream?.thumbnail?.url || data.banner_image?.url || null
    const viewerCount = livestream?.viewer_count || 0

    return NextResponse.json({
      isLive,
      thumbnail,
      viewerCount,
    })
  } catch {
    return NextResponse.json({
      isLive: false,
      thumbnail: null,
      viewerCount: 0,
    })
  }
}
