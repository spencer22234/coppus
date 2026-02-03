"use client"

import type React from "react"

import { motion, useMotionValue, useTransform } from "framer-motion"
import { Trophy } from "lucide-react"
import type { LeaderRow } from "@/lib/api"

interface Top3BoxesProps {
  leaders: LeaderRow[]
}

export function Top3Boxes({ leaders }: Top3BoxesProps) {
  const ranks = [
    { rank: 1, prize: "$1,000", color: "from-yellow-600 to-yellow-400", glow: "shadow-yellow-500/50" },
    { rank: 2, prize: "$400", color: "from-gray-400 to-gray-300", glow: "shadow-gray-400/50" },
    { rank: 3, prize: "$200", color: "from-amber-700 to-amber-600", glow: "shadow-amber-600/50" },
  ]

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-12">
      {ranks.map((rankInfo, idx) => {
        const leader = leaders[idx]
        if (!leader) return null

        return (
          <TrophyBox
            key={rankInfo.rank}
            rank={rankInfo.rank}
            leader={leader}
            prize={rankInfo.prize}
            color={rankInfo.color}
            glow={rankInfo.glow}
          />
        )
      })}
    </div>
  )
}

interface TrophyBoxProps {
  rank: number
  leader: LeaderRow
  prize: string
  color: string
  glow: string
}

function TrophyBox({ rank, leader, prize, color, glow }: TrophyBoxProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-100, 100], [5, -5])
  const rotateY = useTransform(x, [-100, 100], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set(e.clientX - centerX)
    y.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative p-6 bg-gradient-to-br ${color} rounded-xl shadow-2xl ${glow} hover:shadow-3xl transition-shadow cursor-pointer`}
    >
      <div className="absolute top-4 right-4">
        <Trophy className="h-8 w-8 text-white/80" />
      </div>

      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm">
          <span className="text-3xl font-black text-white">#{rank}</span>
        </div>

        <div>
          <p className="text-2xl font-black text-white mb-1">{leader.username}</p>
          <p className="text-sm text-white/80">${leader.wagered.toLocaleString()} wagered</p>
        </div>

        <div className="pt-4 border-t border-white/20">
          <p className="text-xs text-white/70 mb-1">Prize</p>
          <p className="text-3xl font-black text-white">{prize}</p>
        </div>
      </div>

      {rank === 1 && (
        <div className="absolute -top-2 -right-2">
          <div className="relative">
            <div className="absolute inset-0 bg-primary blur-xl animate-pulse" />
            <div className="relative bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
              👑 LEADER
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
