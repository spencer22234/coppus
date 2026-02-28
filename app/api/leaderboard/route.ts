import { type NextRequest, NextResponse } from "next/server"

const SPREADSHEET_ID = "1EBSjalMZxye7K8ZbpLlvEaC0PxTaLqzGs0rAXmjHv68"

const GID_CURRENT = "235680015"
const GID_LAST = "1502602180"

const PRIZE_DISTRIBUTION: Record<number, number> = {
  1: 1000,
  2: 350,
  3: 200,
  4: 130,
  5: 100,
  6: 75,
  7: 60,
  8: 45,
  9: 25,
  10: 15,
}

const MAX_ENTRIES = 15

interface LeaderboardEntry {
  rank: number
  username: string
  wagered: number
  prize: number
}

function censorName(name: string): string {
  if (!name || name.length <= 2) return `${name?.[0] ?? "?"}**`
  if (name.length <= 4) return `${name[0]}${"*".repeat(name.length - 1)}`
  const visible = Math.ceil(name.length * 0.4)
  return name.slice(0, visible) + "*".repeat(name.length - visible)
}

async function fetchSheet(gid: string): Promise<LeaderboardEntry[]> {
  const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:json&gid=${gid}`

  const res = await fetch(url, { next: { revalidate: 120 } })
  if (!res.ok) return []

  const raw = await res.text()
  const match = raw.match(
    /google\.visualization\.Query\.setResponse\(([\s\S]+)\);?$/
  )
  if (!match) return []

  const parsed = JSON.parse(match[1])
  const rows = parsed?.table?.rows
  if (!Array.isArray(rows) || rows.length === 0) return []

  // Actual columns from the sheet:
  // Index 0 = affiliate_name (string)
  // Index 1 = campaign_code (string)
  // Index 2 = user_name (string)     <-- this is the username
  // Index 3 = wagered (number)        <-- this is the wager amount
  // Index 4 = rank (number)           <-- this is the rank

  const entries: LeaderboardEntry[] = []

  for (const row of rows) {
    const cells = row.c
    if (!cells) continue

    const username = cells[2]?.v
    const wagered = cells[3]?.v
    const rank = cells[4]?.v

    if (!username || wagered == null || rank == null) continue

    const rawName = String(username).trim()
    entries.push({
      rank: typeof rank === "number" ? rank : Number.parseInt(String(rank), 10),
      username: censorName(rawName),
      wagered: typeof wagered === "number" ? wagered : Number.parseFloat(String(wagered).replace(/[$,]/g, "")),
      prize: 0,
    })
  }

  // Sort by rank ascending, limit to 15, then assign prizes
  entries.sort((a, b) => a.rank - b.rank)
  const limited = entries.slice(0, MAX_ENTRIES)
  for (const entry of limited) {
    entry.prize = PRIZE_DISTRIBUTION[entry.rank] || 0
  }

  return limited
}

export async function GET(request: NextRequest) {
  try {
    const period = request.nextUrl.searchParams.get("period") || "current"
    const gid = period === "last" ? GID_LAST : GID_CURRENT
    const entries = await fetchSheet(gid)

    return NextResponse.json({
      entries,
      period,
      totalPrize: 2000,
      totalPlayers: entries.length,
    })
  } catch (err) {
    console.error("Leaderboard API error:", err)
    return NextResponse.json(
      { entries: [], period: "current", totalPrize: 2000, totalPlayers: 0 },
      { status: 500 }
    )
  }
}
