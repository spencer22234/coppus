import { NextResponse } from "next/server"
import { maskUsername } from "@/lib/mask-username"

const CSGOWIN_API_KEY = "3797f0135d"

export async function GET() {
  try {
    const params = new URLSearchParams({
      code: "coppus",
      gt: new Date("2025-11-05").getTime().toString(),
      lt: new Date("2025-12-06").getTime().toString(),
      by: "wager",
      sort: "desc",
      search: "",
      take: "10",
      skip: "0",
    })

    console.log("[v0] Fetching CSGOWIN leaderboard with params:", params.toString())

    const response = await fetch(`https://csgowin.com/api/affiliate/external?${params}`, {
      headers: {
        "x-apikey": CSGOWIN_API_KEY,
      },
      next: { revalidate: 30 },
    })

    console.log("[v0] CSGOWIN API response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`[v0] CSGOWIN API error: ${response.status}`, errorText)
      // Return empty leaderboard instead of throwing
      return NextResponse.json({
        success: true,
        leaderboard: [],
        lastUpdated: new Date().toISOString(),
      })
    }

    const data = await response.json()
    console.log("[v0] CSGOWIN API response data:", data)

    // Transform the data to match our leaderboard format
    const leaderboard =
      data.users?.map((user: any, index: number) => ({
        rank: index + 1,
        username: maskUsername(user.name || user.username || "Anonymous"),
        avatar: user.avatar || undefined,
        wagered: user.wager || 0,
        tickets: 0,
      })) || []

    return NextResponse.json({
      success: true,
      leaderboard,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] CSGOWIN leaderboard error:", error)
    // Return empty leaderboard on error
    return NextResponse.json({
      success: true,
      leaderboard: [],
      lastUpdated: new Date().toISOString(),
    })
  }
}
