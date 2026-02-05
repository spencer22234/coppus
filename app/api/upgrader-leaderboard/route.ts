import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

// Your proxy server URL (update after Railway deployment)
const PROXY_SERVER_URL = process.env.UPGRADER_PROXY_URL || "http://localhost:3001"

// Cache configuration
let cachedData: any = null
let cacheTimestamp = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

interface LeaderboardEntry {
  rank: number
  username: string
  wagered: number
  avatar: string
}

function maskUsername(username: string): string {
  if (!username || username.length <= 3) return username
  const firstTwo = username.slice(0, 2)
  const lastOne = username.slice(-1)
  const middleMask = "*".repeat(Math.min(username.length - 3, 5))
  return `${firstTwo}${middleMask}${lastOne}`
}

async function fetchUpgraderLeaderboard(): Promise<LeaderboardEntry[]> {
  const startDate = "2026-01-30T00:00:00.000Z"
  const endDate = "2026-03-01T23:59:59.999Z"

  // Call your proxy server instead of Upgrader directly
  const response = await fetch(`${PROXY_SERVER_URL}/upgrader`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: startDate,
      to: endDate,
    }),
  })

  if (!response.ok) {
    throw new Error(`Proxy server error: ${response.status}`)
  }

  const responseData = await response.json()

  if (responseData.error) {
    return []
  }

  // Extract data from response
  let data: any[] = []
  if (responseData.data?.summarizedBets) {
    data = responseData.data.summarizedBets
  } else if (responseData.summarizedBets) {
    data = responseData.summarizedBets
  } else if (Array.isArray(responseData.data)) {
    data = responseData.data
  } else if (Array.isArray(responseData)) {
    data = responseData
  }

  // Sort by wager amount descending
  const sortedData = data.sort((a, b) => {
    const wagerA = a.wager || a.totalWager || a.wagered || a.amount || 0
    const wagerB = b.wager || b.totalWager || b.wagered || b.amount || 0
    return wagerB - wagerA
  })

  const leaderboard = sortedData.slice(0, 10).map((entry, index) => {
    const wagerInCents = entry.wager || entry.totalWager || entry.wagered || entry.amount || 0
    const wagerInDollars = Math.round((wagerInCents / 100) * 100) / 100
    const username = entry.user?.username || entry.username || entry.name || "Unknown"
    const avatar = entry.user?.avatar || entry.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`

    return {
      rank: index + 1,
      username: maskUsername(username),
      avatar,
      wagered: wagerInDollars,
    }
  })

  return leaderboard
}

export async function GET() {
  try {
    const now = Date.now()

    // Return cached data if still valid
    if (cachedData && now - cacheTimestamp < CACHE_DURATION) {
      return NextResponse.json({
        ...cachedData,
        cached: true,
      })
    }

    const leaderboard = await fetchUpgraderLeaderboard()

    const responseData = {
      success: true,
      leaderboard,
      timestamp: new Date().toISOString(),
    }

    // Update cache
    cachedData = responseData
    cacheTimestamp = now

    return NextResponse.json(responseData)
  } catch (error) {
    console.error("[v0] Upgrader API error:", error)
    
    // Return cached data if available
    if (cachedData) {
      return NextResponse.json({
        ...cachedData,
        cached: true,
        stale: true,
      })
    }

    return NextResponse.json({
      success: true,
      leaderboard: [],
      timestamp: new Date().toISOString(),
    })
  }
}
