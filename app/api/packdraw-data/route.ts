import { NextResponse } from "next/server"

interface PackdrawAPIEntry {
  username: string
  wagerAmount: number
  userId: string
  image?: string
}

interface LeaderboardEntryWithPrize {
  rank: number
  username: string
  wagered: number
  prize: number
}

// Prize structure for Packdraw
const prizeStructure: { [key: number]: number } = {
  1: 500,
  2: 250,
  3: 150,
  4: 50,
  5: 25,
  6: 15,
  7: 10,
}

async function fetchFromPackdrawAPI(): Promise<LeaderboardEntryWithPrize[]> {
  try {
    const apiKey = "54fa53d7-2432-4723-b46a-5477a737016a"
    const endpoint = `https://packdraw.com/api/v1/affiliates/leaderboard?after=01-10-2026&apiKey=${apiKey}`

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 300 }, // Revalidate every 5 minutes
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
      username: entry.username || "Unknown", // No masking
      wagered: entry.wagerAmount ? Math.round(entry.wagerAmount * 100) / 100 : 0,
      prize: prizeStructure[index + 1] || 0, // Add prize amount
    }))

    return leaderboard
  } catch (error) {
    console.error("Error fetching from Packdraw API:", error)
    throw error
  }
}

export async function GET() {
  try {
    const leaderboard = await fetchFromPackdrawAPI()

    return NextResponse.json({
      success: true,
      platform: "packdraw",
      totalPrizePool: 1000,
      currency: "USD",
      lastUpdated: new Date().toISOString(),
      leaderboard,
    })
  } catch (error) {
    console.error("Packdraw Data API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch leaderboard data",
        lastUpdated: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
