import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

const PROXY_SERVER_URL = process.env.UPGRADER_PROXY_URL || "http://localhost:3001"

export async function GET() {
  try {
    // Test the proxy server connection
    const response = await fetch(`${PROXY_SERVER_URL}/upgrader`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "2026-01-30T00:00:00.000Z",
        to: "2026-03-01T23:59:59.999Z",
      }),
    })

    const data = await response.json()

    return NextResponse.json({
      proxyUrl: PROXY_SERVER_URL,
      status: response.status,
      data: data,
    })
  } catch (error: any) {
    return NextResponse.json({
      error: true,
      proxyUrl: PROXY_SERVER_URL,
      message: error.message,
    })
  }
}
