import { NextResponse } from "next/server"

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
  wagered: number
  prize: number
}

// Prize structure for top 10
const PRIZES = [1000, 400, 200, 125, 100, 75, 25, 25, 25, 25]

async function fetchArchiveData(): Promise<LeaderboardEntry[]> {
  const apiKey = "8c77a2b3-d7fa-4e0c-bad6-8c5bdc7878d1"
  const endpoint = "https://www.shock.com/api/v1/get-referrals"

  // November 9, 2025 12:00 PM EST to December 11, 2025 12:00 PM EST
  const minDate = new Date("2025-11-09T17:00:00.000Z").getTime()
  const maxDate = new Date("2025-12-11T17:00:00.000Z").getTime()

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
  })

  if (!response.ok) {
    throw new Error(`Shock API responded with status ${response.status}`)
  }

  const data: ShockAPIEntry[] = await response.json()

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

  const sortedUsers = Array.from(userWagers.entries())
    .map(([username, wagered]) => ({
      username,
      wagered: Math.round(wagered * 100) / 100,
    }))
    .sort((a, b) => b.wagered - a.wagered)
    .slice(0, 10)

  const leaderboard = sortedUsers.map((entry, index) => ({
    rank: index + 1,
    username: entry.username,
    wagered: entry.wagered,
    prize: PRIZES[index] || 0,
  }))

  return leaderboard
}

export async function GET() {
  try {
    const leaderboard = await fetchArchiveData()

    return NextResponse.json({
      success: true,
      period: "November 9, 2025 - December 11, 2025",
      totalPrizePool: 2000,
      leaderboard,
    })
  } catch (error) {
    console.error("Archive API error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch archive data" }, { status: 500 })
  }
}
