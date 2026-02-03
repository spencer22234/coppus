import { NextResponse } from "next/server"

interface ShockAPIEntry {
  username: string
  wagerAmount: string
  depositAmount: string
  commissionAmount: string
  acquireTime: string
}

interface WinnerEntry {
  rank: number
  username: string
  wagered: number
  prize: number
}

const PRIZE_STRUCTURE = [
  { place: 1, amount: 1000 },
  { place: 2, amount: 400 },
  { place: 3, amount: 200 },
  { place: 4, amount: 125 },
  { place: 5, amount: 100 },
  { place: 6, amount: 75 },
  { place: 7, amount: 25 },
  { place: 8, amount: 25 },
  { place: 9, amount: 25 },
  { place: 10, amount: 25 },
]

async function fetchShockWinners(): Promise<WinnerEntry[]> {
  try {
    const apiKey = "8c77a2b3-d7fa-4e0c-bad6-8c5bdc7878d1"
    const endpoint = "https://www.shock.com/api/v1/get-referrals"

    const minDate = new Date("2025-12-11T17:00:00.000Z").getTime() // December 11, 2025 12:00 PM EST
    const maxDate = new Date("2026-01-16T17:00:00.000Z").getTime() // January 16, 2026 12:00 PM EST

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
      next: { revalidate: 300 }, // Cache for 5 minutes
    })

    if (!response.ok) {
      throw new Error(`Shock API responded with status ${response.status}`)
    }

    const data: ShockAPIEntry[] = await response.json()

    // Aggregate wagers by username
    const userWagers = new Map<string, number>()

    data.forEach((entry) => {
      const username = entry.username
      const wagered = Number.parseFloat(entry.wagerAmount) || 0

      if (userWagers.has(username)) {
        userWagers.set(username, userWagers.get(username)! + wagered)
      } else {
        userWagers.set(username, wagered)
      }
    })

    // Sort and get top 10
    const sortedUsers = Array.from(userWagers.entries())
      .map(([username, wagered]) => ({
        username,
        wagered: Math.round(wagered * 100) / 100,
      }))
      .sort((a, b) => b.wagered - a.wagered)
      .slice(0, 10)

    // Add prizes
    const winners = sortedUsers.map((entry, index) => ({
      rank: index + 1,
      username: entry.username,
      wagered: entry.wagered,
      prize: PRIZE_STRUCTURE[index]?.amount || 0,
    }))

    return winners
  } catch (error) {
    console.error("Error fetching Shock winners:", error)
    throw error
  }
}

export async function GET() {
  try {
    const winners = await fetchShockWinners()

    return NextResponse.json({
      success: true,
      leaderboard: "Shock.com",
      period: "December 11, 2025 - January 16, 2026", // Updated period display
      totalPrizePool: "$2,000",
      winners,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Shock data API error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch Shock winners data",
      },
      { status: 500 },
    )
  }
}
