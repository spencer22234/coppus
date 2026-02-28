"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useLeaderboard } from "@/hooks/use-leaderboard"

const prizes = [125, 75, 50] // 1st, 2nd, 3rd prizes

export function LeaderboardPodium() {
  const [mounted, setMounted] = useState(false)
  const { leaderboard, isLoading } = useLeaderboard()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Get top 3 and arrange as [2nd, 1st, 3rd] for display
  const topThree = leaderboard.slice(0, 3)
  const displayOrder =
    topThree.length >= 3
      ? [topThree[1], topThree[0], topThree[2]] // 2nd, 1st, 3rd
      : topThree

  const formatWagered = (wagered: number) => {
    if (wagered >= 1000000) {
      return `${(wagered / 1000000).toFixed(2)}M`
    }
    if (wagered >= 1000) {
      return `${(wagered / 1000).toFixed(2)}K`
    }
    return wagered.toFixed(2)
  }

  if (isLoading) {
    return (
      <div className="mb-12 md:mb-16 flex items-center justify-center py-20">
        <div className="animate-pulse text-muted-foreground">Loading leaderboard...</div>
      </div>
    )
  }

  return (
    <div className="mb-12 md:mb-16 relative">
      <div className="flex items-end justify-center gap-2 sm:gap-3 md:gap-6 px-2">
        {displayOrder.map((player, idx) => {
          if (!player) return null

          const actualRank = player.rank
          const isFirst = actualRank === 1
          const isSecond = actualRank === 2
          const isThird = actualRank === 3
          const prize = prizes[actualRank - 1] || 0

          const cardHeight = isFirst
            ? "h-[280px] sm:h-[320px] md:h-[400px]"
            : isSecond
              ? "h-[240px] sm:h-[280px] md:h-[350px]"
              : "h-[220px] sm:h-[260px] md:h-[330px]"

          const cardWidth = "w-[100px] sm:w-[120px] md:w-[240px]"

          const delay = isFirst ? 0.1 : isSecond ? 0 : 0.2

          const getBorderColor = () => {
            if (isFirst) return "border-yellow-500/50"
            if (isSecond) return "border-gray-400/40"
            return "border-amber-600/40"
          }

          const getPrizeBarColor = () => {
            if (isFirst) return "bg-yellow-500"
            if (isSecond) return "bg-gray-400"
            return "bg-amber-600"
          }

          const getRankBadgeColor = () => {
            if (isFirst) return "bg-yellow-500 text-yellow-950"
            if (isSecond) return "bg-gray-400 text-gray-900"
            return "bg-amber-600 text-amber-950"
          }

          const getRankText = () => {
            if (isFirst) return "1ST"
            if (isSecond) return "2ND"
            return "3RD"
          }

          return (
            <div
              key={player.rank}
              className={`${cardHeight} ${cardWidth} flex flex-col`}
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(40px) scale(0.95)",
                transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`,
              }}
            >
              <div
                className={`
                  flex-1 rounded-xl border ${getBorderColor()}
                  bg-[#0d0d14]
                  flex flex-col items-center pt-4 sm:pt-6 md:pt-8 pb-0 relative overflow-hidden
                  transition-all duration-300 hover:scale-[1.02]
                  group
                `}
              >
                {/* Subtle diagonal lines pattern */}
                <div
                  className="absolute inset-0 opacity-[0.02] pointer-events-none"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 10px,
                      rgba(255,255,255,0.5) 10px,
                      rgba(255,255,255,0.5) 11px
                    )`,
                  }}
                />

                {/* Logo */}
                <div className="relative mb-2 sm:mb-3 md:mb-4 z-10">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 rounded-full bg-[#15151f] flex items-center justify-center border border-white/5">
                    <Image
                      src="/images/image-removebg-preview-20-202026-01.png"
                      alt="Roulo"
                      width={60}
                      height={60}
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 object-contain"
                      unoptimized
                    />
                  </div>
                  <div
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 ${getRankBadgeColor()} px-1.5 sm:px-2 py-0.5 rounded text-[8px] sm:text-[10px] md:text-xs font-black`}
                  >
                    {getRankText()}
                  </div>
                </div>

                <p className="font-bold text-white text-[9px] sm:text-xs md:text-base mb-2 sm:mb-3 md:mb-4 tracking-wide z-10 font-mono truncate max-w-[90px] sm:max-w-[110px] md:max-w-[220px] text-center px-1">
                  {player.username}
                </p>

                {/* Wagered section */}
                <div className="text-center mb-2 sm:mb-4 md:mb-6 z-10 px-2 sm:px-3">
                  <p className="hidden sm:block text-[9px] md:text-[10px] text-muted-foreground uppercase tracking-[0.15em] mb-1.5">
                    Wagered
                  </p>
                  <div className="bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 md:px-5 md:py-2.5">
                    <span className="font-mono font-bold text-white text-xs sm:text-sm md:text-xl">
                      ${formatWagered(player.wagered)}
                    </span>
                  </div>
                </div>

                <div className="flex-1" />

                {/* Prize bar */}
                <div
                  className={`w-full ${getPrizeBarColor()} py-2 sm:py-3 md:py-4 flex flex-col items-center justify-center`}
                >
                  <span
                    className={`font-black text-base sm:text-lg md:text-2xl ${isFirst ? "text-yellow-950" : isSecond ? "text-gray-900" : "text-amber-950"}`}
                  >
                    ${prize}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
