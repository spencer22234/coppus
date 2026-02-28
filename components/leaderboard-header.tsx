"use client"

import { useState, useEffect } from "react"
import { Copy, Check } from "lucide-react"
import Image from "next/image"
import { AnimateOnScroll } from "./animate-on-scroll"
import { HackerText } from "./hacker-text"

export function LeaderboardHeader() {
  const [copied, setCopied] = useState(false)
  const [mounted, setMounted] = useState(false)
  const rouloRefLink = "https://roulo.com/join"

  const stakeRefLink = "https://stake.com/?c=onzki"

  useEffect(() => {
    setMounted(true)
  }, [])

  const copyCode = () => {
    navigator.clipboard.writeText("ONZKI")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimateOnScroll>
      <div className="text-center mb-12 md:mb-16 relative z-20">
        {/* Prize amount */}
        <div className="mb-6">
          <span className="text-yellow-400 font-bold text-xl md:text-2xl">$250</span>
          <span className="text-muted-foreground text-lg md:text-xl font-medium ml-2">MONTHLY</span>
        </div>

        <div className="mb-6">
          <HackerText />
        </div>

        {/* Subtitle */}
        <p className="text-muted-foreground text-sm md:text-base mb-8 max-w-md mx-auto">
          Compete against other players and win big rewards!
        </p>

        {/* Code and CTA */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={copyCode}
            className="flex items-center gap-2 bg-secondary/60 border border-border/50 rounded-lg px-4 py-2.5 hover:bg-secondary/80 transition-colors"
          >
            <span className="text-muted-foreground text-sm">CODE:</span>
            <span className="text-white font-bold tracking-wider">ONZKI</span>
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
          </button>

          <a
            href={stakeRefLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d text-sm flex items-center gap-2"
          >
            Join Stake
          </a>
        </div>
      </div>
    </AnimateOnScroll>
  )
}
