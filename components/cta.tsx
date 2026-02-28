"use client"

import { AnimateOnScroll } from "./animate-on-scroll"
import { SiKick } from "@icons-pack/react-simple-icons"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect, useCallback } from "react"
import { Play } from "lucide-react"

interface KickChannelData {
  isLive: boolean
  thumbnail: string | null
  viewerCount: number
}

export function CTA() {
  const [channelData, setChannelData] = useState<KickChannelData>({
    isLive: false,
    thumbnail: null,
    viewerCount: 0,
  })
  const [thumbLoaded, setThumbLoaded] = useState(false)
  const [thumbError, setThumbError] = useState(false)

  const fetchKickData = useCallback(async () => {
    try {
      const res = await fetch("/api/kick/onzki")
      if (res.ok) {
        const data = await res.json()
        setChannelData(data)
        // Reset thumb state when new data arrives
        if (data.thumbnail) {
          setThumbLoaded(false)
          setThumbError(false)
        }
      }
    } catch {
      // Silently fail, keep previous state
    }
  }, [])

  useEffect(() => {
    fetchKickData()
    const interval = setInterval(fetchKickData, 60000)
    return () => clearInterval(interval)
  }, [fetchKickData])

  const showThumbnail = channelData.thumbnail && thumbLoaded && !thumbError

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">

      <div className="container mx-auto px-4 relative">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          {/* Left side */}
          <AnimateOnScroll direction="left">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#53fc18] text-black text-sm font-semibold mb-6">
                <SiKick className="w-4 h-4" />
                {channelData.isLive ? "Live Now" : "Live on Kick"}
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                Watch <span className="text-[#53fc18]">ONZKI</span> Live
              </h2>

              <p className="text-muted-foreground text-lg mb-8 max-w-md leading-relaxed">
                Come hang out on Kick! Live gambling sessions, giveaways, and community vibes. Drop by and say hi.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://kick.com/onzki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-kick inline-flex items-center gap-3 text-base px-6 py-3 rounded-lg font-semibold"
                >
                  <SiKick className="w-5 h-5" />
                  Watch on Kick
                </Link>
                <Link
                  href="https://kick.com/onzki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base px-5 py-3 rounded-lg font-medium border border-[#53fc18]/40 text-[#53fc18] hover:bg-[#53fc18]/10 transition-colors"
                >
                  Follow on Kick
                </Link>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right side - Stream preview with guaranteed fallback */}
          <AnimateOnScroll direction="right">
            <Link
              href="https://kick.com/onzki"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="rounded-xl overflow-hidden bg-card border border-border group-hover:border-[#53fc18]/50 transition-colors">
                {/* 16:9 container - ALWAYS shows something */}
                <div className="relative aspect-video overflow-hidden">
                  {/* Layer 1: Always-visible CSS fallback (never empty/black) */}
                  <div className="absolute inset-0 kick-fallback-bg flex items-center justify-center">
                    {/* Grid pattern */}
                    <div className="absolute inset-0 opacity-20" style={{
                      backgroundImage: "linear-gradient(oklch(0.4 0.1 140 / 0.15) 1px, transparent 1px), linear-gradient(90deg, oklch(0.4 0.1 140 / 0.15) 1px, transparent 1px)",
                      backgroundSize: "40px 40px"
                    }} />

                    {/* Center play button */}
                    <div className="relative z-10 w-16 h-16 rounded-full bg-[#53fc18]/20 border-2 border-[#53fc18]/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#53fc18]/30 transition-all">
                      <Play className="w-6 h-6 text-[#53fc18] fill-[#53fc18]/40 ml-0.5" />
                    </div>

                    {/* KICK watermark bottom-right */}
                    <div className="absolute bottom-3 right-4 flex items-center gap-1.5 opacity-30">
                      <SiKick className="w-5 h-5 text-white" />
                      <span className="text-sm font-bold text-white tracking-wide">KICK</span>
                    </div>
                  </div>

                  {/* Layer 2: Actual thumbnail - fades in on load, stays hidden on error */}
                  {channelData.thumbnail && !thumbError && (
                    <Image
                      src={channelData.thumbnail || "/placeholder.svg"}
                      alt="Onzki stream"
                      fill
                      className={`object-cover relative z-[1] transition-opacity duration-500 ${showThumbnail ? "opacity-100" : "opacity-0"}`}
                      onLoad={() => setThumbLoaded(true)}
                      onError={() => setThumbError(true)}
                      unoptimized
                    />
                  )}

                  {/* Gradient overlay on thumbnail */}
                  {showThumbnail && (
                    <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  )}

                  {/* Status badge - always on top */}
                  <div className="absolute top-3 left-3 z-10">
                    {channelData.isLive ? (
                      <div className="bg-red-500 text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1.5 shadow-lg">
                        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        {"LIVE \u00B7 "}{channelData.viewerCount.toLocaleString()} viewers
                      </div>
                    ) : (
                      <div className="bg-black/70 backdrop-blur-sm text-muted-foreground px-3 py-1 rounded-md text-xs font-medium">
                        Offline
                      </div>
                    )}
                  </div>
                </div>

                {/* Channel info bar */}
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#53fc18]/50">
                    <Image
                      src="/images/onzki-logo.webp"
                      alt="Onzki"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">ONZKI</div>
                    <div className="text-sm text-muted-foreground">kick.com/onzki</div>
                  </div>
                </div>
              </div>
            </Link>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
