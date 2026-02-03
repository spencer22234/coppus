import { NextResponse } from "next/server"
import { maskUsername } from "@/lib/mask-username"

interface PackdrawAPIEntry {
  username: string
  wagerAmount: number
  userId: string
  image?: string
}

interface LeaderboardEntry {
  rank: number
  username: string
  avatar?: string
  wagered: number
}

async function fetchFromPackdrawAPI(): Promise<LeaderboardEntry[]> {
  try {
    const apiKey = "54fa53d7-2432-4723-b46a-5477a737016a"
    const endpoint = `https://packdraw.com/api/v1/affiliates/leaderboard?after=01-10-2026&apiKey=${apiKey}`

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Packdraw API responded with status ${response.status}`)
    }

    const responseData = await response.json()

    let data: PackdrawAPIEntry[]

    if (Array.isArray(responseData)) {
      data = responseData
    } else if (responseData.data && Array.isArray(responseData.data)) {
      data = responseData.data
    } else if (responseData.leaderboard && Array.isArray(responseData.leaderboard)) {
      data = responseData.leaderboard
    } else if (responseData.users && Array.isArray(responseData.users)) {
      data = responseData.users
    } else {
      console.error("Unexpected Packdraw API response structure")
      throw new Error("Packdraw API returned unexpected data structure")
    }

    const leaderboard = data.slice(0, 10).map((entry, index) => ({
      rank: index + 1,
      username: maskUsername(entry.username || "Unknown"),
      avatar: index < 3 ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.username}` : undefined,
      wagered: entry.wagerAmount ? Math.round(entry.wagerAmount * 100) / 100 : 0,
    }))

    return leaderboard
  } catch (error) {
    console.error("Error fetching from Packdraw API:", error)
    throw error
  }
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    username: maskUsername("PackMaster"),
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PackMaster",
    wagered: 145821.57,
  },
  {
    rank: 2,
    username: maskUsername("BoxOpener"),
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BoxOpener",
    wagered: 98441.95,
  },
  {
    rank: 3,
    username: maskUsername("LuckyUnbox"),
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LuckyUnbox",
    wagered: 76532.68,
  },
  {
    rank: 4,
    username: maskUsername("CrateKing"),
    wagered: 54500.0,
  },
  {
    rank: 5,
    username: maskUsername("UnboxPro"),
    wagered: 48500.0,
  },
  {
    rank: 6,
    username: maskUsername("PackHunter"),
    wagered: 42000.0,
  },
  {
    rank: 7,
    username: maskUsername("BoxAddict"),
    wagered: 36000.0,
  },
  {
    rank: 8,
    username: maskUsername("DrawMaster"),
    wagered: 31500.0,
  },
  {
    rank: 9,
    username: maskUsername("UnboxLegend"),
    wagered: 27000.0,
  },
  {
    rank: 10,
    username: maskUsername("PackChaser"),
    wagered: 23000.0,
  },
]

export async function GET() {
  try {
    let leaderboard: LeaderboardEntry[]

    try {
      leaderboard = await fetchFromPackdrawAPI()
    } catch (apiError) {
      console.log("Using mock data, Packdraw API unavailable:", apiError)
      leaderboard = mockLeaderboard
    }

    return NextResponse.json({
      success: true,
      leaderboard,
    })
  } catch (error) {
    console.error("Packdraw Leaderboard API error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch leaderboard" }, { status: 500 })
  }
}
