import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Onzki | #1 Stake Rewards",
  description:
    "World's #1 Stake.com Rewards | Exclusive Casino Bonuses | Monthly Leaderboards",
  generator: "",
  icons: {
    icon: "/images/onzki-logo.webp",
    apple: "/images/onzki-logo.webp",
  },
}

export const viewport: Viewport = {
  themeColor: "#0B1620",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
