import { NextResponse } from "next/server"
import { maskUsername } from "@/lib/mask-username"

interface PackrushAPIEntry {
  username: string
  volumeInCents?: number
  volume?: number
  centsVolume?: number
  totalWagered?: number
  odooUserId?: string
  odooPartnerId?: string
}

interface LeaderboardEntry {
  rank: number
  username: string
  avatar?: string
  wagered: number
}

async function fetchFromPackrushAPI(): Promise<LeaderboardEntry[]> {
  try {
    const endpoint = `https://www.packrush.com/api/leaderboards/affiliate?userId=user_38YAjMCKQxfK1qLTcxlluReYHyC&startTime=2026-01-20T00:00:00.000Z`

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
      redirect: "follow",
    })

    if (!response.ok) {
      throw new Error(`Packrush API responded with status ${response.status}`)
    }

    const responseData = await response.json()
    console.log("[v0] Packrush API raw response:", JSON.stringify(responseData).substring(0, 500))

    let data: PackrushAPIEntry[]

    if (Array.isArray(responseData)) {
      data = responseData
    } else if (responseData.data && Array.isArray(responseData.data)) {
      data = responseData.data
    } else if (responseData.leaderboard && Array.isArray(responseData.leaderboard)) {
      data = responseData.leaderboard
    } else if (responseData.users && Array.isArray(responseData.users)) {
      data = responseData.users
    } else {
      console.error("Unexpected Packrush API response structure:", responseData)
      throw new Error("Packrush API returned unexpected data structure")
    }

    console.log("[v0] Packrush entries count:", data.length)
    console.log("[v0] First entry sample:", JSON.stringify(data[0]))

    // Sort by volumeInCents (wager amount in cents) descending
    const sortedData = data.sort((a, b) => (b.volumeInCents || b.centsVolume || b.volume || 0) - (a.volumeInCents || a.centsVolume || a.volume || 0))

    const leaderboard = sortedData.slice(0, 10).map((entry, index) => {
      const volumeInCents = entry.volumeInCents || entry.centsVolume || entry.volume || 0
      const volumeInDollars = Math.round((volumeInCents / 100) * 100) / 100
      
      return {
        rank: index + 1,
        username: maskUsername(entry.username || "Unknown"),
        avatar: index < 3 ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.username}` : undefined,
        wagered: volumeInDollars,
      }
    })

    console.log("[v0] Packrush leaderboard result:", JSON.stringify(leaderboard, null, 2))

    return leaderboard
  } catch (error) {
    console.error("Error fetching from Packrush API:", error)
    throw error
  }
}

export async function GET() {
  try {
    let leaderboard: LeaderboardEntry[]

    try {
      leaderboard = await fetchFromPackrushAPI()
    } catch (apiError) {
      console.log("Packrush API unavailable:", apiError)
      leaderboard = []
    }

    return NextResponse.json({
      success: true,
      leaderboard,
    })
  } catch (error) {
    console.error("Packrush Leaderboard API error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch leaderboard" }, { status: 500 })
  }
}
