import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// Default leaderboard settings
const defaultSettings = {
  totalPrize: 2000,
  prizes: {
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
  },
  timerEndDate: "2026-03-31T23:59:59",
  title: "$2,000",
  subtitle: "Monthly Leaderboard",
}

// In-memory storage
let leaderboardSettings = { ...defaultSettings }

// Verify admin session
async function verifyAdminSession() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get("admin_session")

  if (!sessionCookie) return false

  try {
    const sessionData = JSON.parse(
      Buffer.from(sessionCookie.value, "base64").toString()
    )
    const fourHoursMs = 4 * 60 * 60 * 1000
    return sessionData.authenticated && Date.now() - sessionData.timestamp < fourHoursMs
  } catch {
    return false
  }
}

// GET - Fetch leaderboard settings
export async function GET() {
  return NextResponse.json({ settings: leaderboardSettings })
}

// PUT - Update leaderboard settings
export async function PUT(request: Request) {
  const isAdmin = await verifyAdminSession()
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    leaderboardSettings = { ...leaderboardSettings, ...body }
    return NextResponse.json({ success: true, settings: leaderboardSettings })
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 })
  }
}
