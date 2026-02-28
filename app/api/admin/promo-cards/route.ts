import { NextResponse } from "next/server"
import { cookies } from "next/headers"

// Default promo card data matching the existing Features component
const defaultPromoCards = [
  {
    id: "1",
    logoUrl: "/images/stake-logo.png",
    mainTitle: "FREE $21 USD Bonus",
    subtext: "Deposit $21 and get $21 FREE instantly",
    codeText: "ONZKI",
    cornerTag: "BEST OFFER",
    cornerTagColor: "blue", // blue, green, red, orange, purple
    buttonText: "CLAIM $21 NOW",
    buttonLink: "https://stake.com/?c=onzki",
    showBorder: true,
    showTerms: true,
    termsContent: [
      "New Accounts only",
      'Must apply code "Onzki" when signing up',
      "Deposit & Wager $21 USD",
      "No wager abuse allowed",
    ],
    features: ["Fast payouts", "Trusted platform", "Worldwide access"],
  },
]

// In-memory storage (will reset on server restart, but works for demo)
// In production, you'd use a database
let promoCardsData = [...defaultPromoCards]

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

// GET - Fetch all promo cards
export async function GET() {
  return NextResponse.json({ cards: promoCardsData })
}

// POST - Add new promo card
export async function POST(request: Request) {
  const isAdmin = await verifyAdminSession()
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const newCard = {
      id: Date.now().toString(),
      ...body,
    }
    promoCardsData.push(newCard)
    return NextResponse.json({ success: true, card: newCard })
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 })
  }
}

// PUT - Update existing promo card
export async function PUT(request: Request) {
  const isAdmin = await verifyAdminSession()
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { id, ...updates } = body
    
    const cardIndex = promoCardsData.findIndex((c) => c.id === id)
    if (cardIndex === -1) {
      return NextResponse.json({ error: "Card not found" }, { status: 404 })
    }

    promoCardsData[cardIndex] = { ...promoCardsData[cardIndex], ...updates }
    return NextResponse.json({ success: true, card: promoCardsData[cardIndex] })
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 })
  }
}

// DELETE - Remove promo card
export async function DELETE(request: Request) {
  const isAdmin = await verifyAdminSession()
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")
    
    if (!id) {
      return NextResponse.json({ error: "Card ID required" }, { status: 400 })
    }

    promoCardsData = promoCardsData.filter((c) => c.id !== id)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
