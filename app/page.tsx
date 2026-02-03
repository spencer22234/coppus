"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { PromoCard } from "@/components/promo-card"
import { Play, Trophy } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function HomePage() {
  const [isLive, setIsLive] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showStreamModal, setShowStreamModal] = useState(false)
  const [streamUrl, setStreamUrl] = useState("")

  useEffect(() => {
    const checkLiveStatus = async () => {
      try {
        const response = await fetch("https://kick.com/api/v2/channels/c0ppus")
        const data = await response.json()
        setIsLive(data?.livestream?.is_live || false)
      } catch (error) {
        console.error("[v0] Failed to check live status:", error)
      } finally {
        setLoading(false)
      }
    }

    checkLiveStatus()
    const interval = setInterval(checkLiveStatus, 60000)

    return () => clearInterval(interval)
  }, [])

  const handleWatchLive = async () => {
    try {
      const response = await fetch("https://kick.com/api/v2/channels/c0ppus/playback-url")
      const data = await response.json()

      if (data?.playback_url) {
        setStreamUrl(data.playback_url)
        setShowStreamModal(true)
      } else {
        window.open("https://kick.com/c0ppus", "_blank")
      }
    } catch (error) {
      console.error("[v0] Failed to fetch playback URL:", error)
      window.open("https://kick.com/c0ppus", "_blank")
    }
  }

  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <main className="relative z-0 pt-14 md:pt-16 lg:pt-20">
        <div className="container mx-auto px-3 md:px-4 py-4 md:py-6 lg:py-10">
          <div className="grid lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-3 md:space-y-4 lg:space-y-6"
            >
              <div className="space-y-2 md:space-y-3 lg:space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-balance leading-tight">
                  <span className="text-primary">COPPUS</span>
                  <br />
                  <span className="text-foreground/95">The Degen Gambler</span>
                </h1>

                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground/80 max-w-lg text-pretty leading-relaxed">
                  Watch the most insane gambling streams live. Join the $2,000 Shock, $1,000 Packdraw, $1,000 Packrush, and $1,000 Upgrader leaderboards
                  and compete for massive prizes using code <span className="text-primary font-bold">COPPUS</span>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 md:gap-3 lg:gap-4">
                <Button
                  size="lg"
                  onClick={handleWatchLive}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm md:text-base px-4 sm:px-6 md:px-8 py-4 md:py-5 lg:py-6 shadow-md transition-all hover:scale-105 rounded-lg"
                >
                  <Play className="mr-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                  Watch Live
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-2 border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground font-bold text-xs sm:text-sm md:text-base px-4 sm:px-6 md:px-8 py-4 md:py-5 lg:py-6 bg-transparent transition-all hover:scale-105 rounded-lg"
                >
                  <Link href="/leaderboard">
                    <Trophy className="mr-2 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                    View Leaderboard
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center justify-center lg:justify-end order-first lg:order-last"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse" />
                <img
                  src="/images/image-removebg-preview-20-2885-29.png"
                  alt="Coppus"
                  className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-72 lg:h-72 xl:w-96 xl:h-96 object-contain drop-shadow-2xl animate-float"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-3 md:px-4 py-4 md:py-6 lg:py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-3 md:mb-4 lg:mb-6"
          >
            <p className="text-sm md:text-base lg:text-lg xl:text-xl font-bold text-muted-foreground animate-bounce">
              ↓ Scroll Down for Bonuses ↓
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto"
          >
            <PromoCard platform="shock" />
            <PromoCard platform="packdraw" />
            <PromoCard platform="packrush" />
            <PromoCard platform="upgrader" />
          </motion.div>
        </div>
      </main>

      <Dialog open={showStreamModal} onOpenChange={setShowStreamModal}>
        <DialogContent className="max-w-4xl w-full bg-black/95 border-primary/30">
          <DialogHeader>
            <DialogTitle className="text-primary text-xl font-bold">Coppus Live Stream</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
            {streamUrl && (
              <iframe src={streamUrl} className="w-full h-full" allowFullScreen allow="autoplay; fullscreen" />
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </>
  )
}
