"use client"

import { motion } from "framer-motion"
import { Trophy3D } from "./trophy-3d"
import { Card } from "@/components/ui/card"

interface PrizeBoxProps {
  rank: 1 | 2 | 3
  amount: string
  delay?: number
}

export function PrizeBox({ rank, amount, delay = 0 }: PrizeBoxProps) {
  const titles = {
    1: "First Place",
    2: "Second Place",
    3: "Third Place",
  }

  const gradients = {
    1: "from-yellow-500/20 to-yellow-600/5",
    2: "from-gray-400/20 to-gray-500/5",
    3: "from-amber-600/20 to-amber-700/5",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="relative"
    >
      <Card
        className={`bg-gradient-to-br ${gradients[rank]} backdrop-blur-sm border-primary/30 p-8 text-center space-y-4 overflow-hidden`}
      >
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/30 rounded-full"
              animate={{
                x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.5,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <Trophy3D rank={rank} className="w-32 h-32 mx-auto" />
          <h3 className="text-2xl font-black text-foreground">{titles[rank]}</h3>
          <p className="text-4xl font-black text-primary neon-text">{amount}</p>
        </div>
      </Card>
    </motion.div>
  )
}
