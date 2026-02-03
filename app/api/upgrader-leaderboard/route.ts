import { NextResponse } from "next/server"
import { ProxyAgent, fetch as undiciFetch } from "undici"

// Force Node.js runtime (not Edge) for proxy support
export const runtime = "nodejs"
export const dynamic = "force-dynamic"

// Fixie proxy configuration
const FIXIE_PROXY_URL = "http://fixie:qJXRYnxw0sFziMz@criterium.usefixie.com:80"

// Cache configuration
let cachedData: any = null
let cacheTimestamp = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes to stay within Fixie free tier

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
  const apiKey = "c15894ce-7f88-43be-958d-5aa4b4a88a99"
  const startDate = "2026-01-30T00:00:00.000Z"
  const endDate = "2026-03-01T23:59:59.999Z"

  // Create proxy agent
  const proxyAgent = new ProxyAgent(FIXIE_PROXY_URL)

  console.log("[v0] Upgrader: Making request through Fixie proxy")

  const response = await undiciFetch("https://api.upgrader.com/affiliate/creator/get-stats", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      apikey: apiKey,
      from: startDate,
      to: endDate,
    }),
    dispatcher: proxyAgent,
  })

  console.log("[v0] Upgrader: Response status:", response.status)

  if (!response.ok) {
    const errorText = await response.text()
    console.error("[v0] Upgrader API error:", response.status, errorText.substring(0, 200))
    
    if (response.status === 403 && errorText.includes("cloudflare")) {
      console.error("[v0] Upgrader: Blocked by Cloudflare - IP not whitelisted")
      return []
    }
    throw new Error(`Upgrader API error: ${response.status}`)
  }

  const responseData = await response.json() as any
  console.log("[v0] Upgrader API response keys:", Object.keys(responseData))

  if (responseData.error) {
    console.error("[v0] Upgrader API returned error:", responseData)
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

  console.log("[v0] Upgrader: Found", data.length, "entries")
  if (data.length > 0) {
    console.log("[v0] Upgrader first entry keys:", Object.keys(data[0]))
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
      console.log("[v0] Upgrader: Returning cached data")
      return NextResponse.json({
        ...cachedData,
        cached: true,
      })
    }

    console.log("[v0] Upgrader: Fetching fresh data")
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
    console.error("[v0] Upgrader leaderboard error:", error)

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
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
