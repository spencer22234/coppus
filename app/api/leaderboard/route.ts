import { NextResponse } from "next/server"
import { maskUsername } from "@/lib/mask-username"

interface ShockAPIEntry {
  username: string
  wagerAmount: string
  depositAmount: string
  commissionAmount: string
  acquireTime: string
}

interface LeaderboardEntry {
  rank: number
  username: string
  avatar?: string
  wagered: number
}

async function fetchFromShockAPI(): Promise<LeaderboardEntry[]> {
  const apiKey = "8c77a2b3-d7fa-4e0c-bad6-8c5bdc7878d1"
  const endpoint = "https://www.shock.com/api/v1/get-referrals"

  // January 16, 2026 12:00 PM EST = January 16, 2026 17:00 UTC
  const minDate = new Date("2026-01-16T17:00:00.000Z").getTime()
  // February 16, 2026 12:00 PM EST = February 16, 2026 17:00 UTC
  const maxDate = new Date("2026-02-16T17:00:00.000Z").getTime()

  console.log("[v0] Fetching Shock API with dates:", { minDate, maxDate })

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      apiKey: apiKey,
      minDate: minDate,
      maxDate: maxDate,
    }),
    cache: "no-store",
    redirect: "follow",
  })

  console.log("[v0] Shock API response status:", response.status)

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Shock API error response:", errorText)
    throw new Error(`Shock API responded with status ${response.status}: ${errorText}`)
  }

  const data = await response.json()
  console.log("[v0] Shock API raw response:", JSON.stringify(data).slice(0, 500))

  let entries: ShockAPIEntry[] = []
  if (Array.isArray(data)) {
    entries = data
  } else if (data.data && Array.isArray(data.data)) {
    entries = data.data
  } else if (data.referrals && Array.isArray(data.referrals)) {
    entries = data.referrals
  }

  console.log("[v0] Parsed entries count:", entries.length)

  if (entries.length === 0) {
    console.log("[v0] No entries found, returning empty leaderboard")
    return []
  }

  const userWagers = new Map<string, number>()

  entries.forEach((entry) => {
    const username = entry.username
    const wagered = Number.parseFloat(entry.wagerAmount) || 0

    if (userWagers.has(username)) {
      userWagers.set(username, userWagers.get(username)! + wagered)
    } else {
      userWagers.set(username, wagered)
    }
  })

  const sortedUsers = Array.from(userWagers.entries())
    .map(([username, wagered]) => ({
      username,
      wagered: Math.round(wagered * 100) / 100,
    }))
    .sort((a, b) => b.wagered - a.wagered)
    .slice(0, 10)

  console.log("[v0] Top users:", sortedUsers)

  const leaderboard = sortedUsers.map((entry, index) => ({
    rank: index + 1,
    username: maskUsername(entry.username),
    avatar: index < 3 ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.username}` : undefined,
    wagered: entry.wagered,
  }))

  return leaderboard
}

export async function GET() {
  try {
    const leaderboard = await fetchFromShockAPI()

    return NextResponse.json({
      success: true,
      leaderboard,
    })
  } catch (error) {
    console.error("[v0] Leaderboard API error:", error)
    return NextResponse.json({
      success: true,
      leaderboard: [],
      error: error instanceof Error ? error.message : "Failed to fetch leaderboard",
    })
  }
}
