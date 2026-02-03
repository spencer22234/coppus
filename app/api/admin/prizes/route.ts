import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"

async function checkAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")
  return session?.value === "authenticated"
}

// Get all prizes for a leaderboard
export async function GET(request: Request) {
  try {
    const isAuthenticated = await checkAuth()
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const leaderboardId = searchParams.get("leaderboard_id")

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("leaderboard_prizes")
      .select("*")
      .eq("leaderboard_id", leaderboardId)
      .order("place", { ascending: true })

    if (error) throw error

    return NextResponse.json({ success: true, prizes: data })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch prizes" }, { status: 500 })
  }
}

// Create a new prize place
export async function POST(request: Request) {
  try {
    const isAuthenticated = await checkAuth()
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { leaderboard_id, place, prize_amount } = await request.json()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("leaderboard_prizes")
      .insert({ leaderboard_id, place, prize_amount })
      .select()

    if (error) throw error

    return NextResponse.json({ success: true, prize: data[0] })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create prize" }, { status: 500 })
  }
}

// Update a prize
export async function PUT(request: Request) {
  try {
    const isAuthenticated = await checkAuth()
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { id, prize_amount } = await request.json()
    const supabase = await createClient()

    const { error } = await supabase
      .from("leaderboard_prizes")
      .update({ prize_amount, updated_at: new Date().toISOString() })
      .eq("id", id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update prize" }, { status: 500 })
  }
}

// Delete a prize
export async function DELETE(request: Request) {
  try {
    const isAuthenticated = await checkAuth()
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    const supabase = await createClient()
    const { error } = await supabase.from("leaderboard_prizes").delete().eq("id", id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete prize" }, { status: 500 })
  }
}
