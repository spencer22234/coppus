import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LoadingScreen } from "@/components/loading-screen"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Coppus — The Degen Gambler",
  description: "$2,000 Leaderboard | Watch Live on Kick | Use code COPPUS on Shock.com",
  generator: "v0.app",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Coppus — The Degen Gambler",
    description: "$2,000 Leaderboard | Watch Live on Kick | Use code COPPUS on Shock.com",
    url: "https://coppus.com",
    siteName: "Coppus",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Coppus - The Degen Gambler",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coppus — The Degen Gambler",
    description: "$2,000 Leaderboard | Watch Live on Kick",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <LoadingScreen />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
