import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"

async function checkAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")
  return session?.value === "authenticated"
}

export async function GET() {
  try {
    const isAuthenticated = await checkAuth()
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const supabase = await createClient()
    const { data, error } = await supabase.from("leaderboards").select("*").order("platform", { ascending: true })

    if (error) throw error

    return NextResponse.json({ success: true, leaderboards: data })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch leaderboards" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const isAuthenticated = await checkAuth()
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { id, prize_amount } = await request.json()
    const supabase = await createClient()

    const { error } = await supabase
      .from("leaderboards")
      .update({ prize_amount, updated_at: new Date().toISOString() })
      .eq("id", id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update leaderboard" }, { status: 500 })
  }
}
