"use client"

import type React from "react"

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { useRef, useState } from "react"

interface PodiumBoxProps {
  rank: 1 | 2 | 3
  username: string
  avatar?: string
  wagered: number | null | undefined
  prize: string
  delay?: number
}

export function PodiumBox({ rank, username, avatar, wagered, prize, delay = 0 }: PodiumBoxProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 200 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig)
  const scale = useSpring(1, springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set((e.clientX - centerX) / rect.width)
    mouseY.set((e.clientY - centerY) / rect.height)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    scale.set(1.05)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
    scale.set(1)
  }

  const borderColors = {
    1: "border-yellow-500",
    2: "border-slate-400",
    3: "border-amber-600",
  }

  const glowColors = {
    1: "shadow-[0_0_30px_rgba(234,179,8,0.5)]",
    2: "shadow-[0_0_30px_rgba(148,163,184,0.5)]",
    3: "shadow-[0_0_30px_rgba(217,119,6,0.5)]",
  }

  const badgeColors = {
    1: "bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 text-black",
    2: "bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500 text-black",
    3: "bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-white",
  }

  const buttonColors = {
    1: "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black shadow-lg shadow-yellow-500/50",
    2: "bg-gradient-to-r from-slate-400 to-slate-500 hover:from-slate-300 hover:to-slate-400 text-black shadow-lg shadow-slate-400/50",
    3: "bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white shadow-lg shadow-amber-600/50",
  }

  const sizeClasses = rank === 1 ? "max-w-lg" : "max-w-xs"
  const minHeight = rank === 1 ? "min-h-[450px]" : "min-h-[400px]"

  const formatWager = (amount: number | null | undefined) => {
    if (amount === null || amount === undefined || isNaN(amount)) {
      return "0.00"
    }
    return amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  const avatarUrl =
    avatar ||
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2885%29-ON8NkzkkTvHRxaPnA5QRmIlxb2jxPA.png"

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100, scale: 0.8, rotateX: -20 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      transition={{
        duration: 1,
        delay,
        type: "spring",
        stiffness: 80,
        damping: 15,
      }}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full ${sizeClasses}`}
    >
      <div
        className={`bg-black/90 backdrop-blur-md border ${borderColors[rank]} ${isHovered ? glowColors[rank] : ""} shadow-xl rounded-2xl p-6 flex flex-col items-center justify-between space-y-4 relative overflow-hidden group transition-all duration-500 ${minHeight}`}
        style={{
          transform: "translateZ(50px)",
        }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-sm"
            style={{
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              background:
                rank === 1
                  ? `rgba(234, 179, 8, ${0.4 + Math.random() * 0.4})`
                  : rank === 2
                    ? `rgba(148, 163, 184, ${0.4 + Math.random() * 0.4})`
                    : `rgba(217, 119, 6, ${0.4 + Math.random() * 0.4})`,
            }}
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100, -30],
              opacity: [0, 1, 0],
              scale: [0, 2.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.1,
              ease: "easeOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: "100%",
            }}
          />
        ))}

        <div className="relative z-10 flex flex-col items-center space-y-3 flex-1 justify-center">
          <div className="relative">
            <motion.div
              className="relative"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <motion.img
                src={avatarUrl}
                alt={username}
                className={`w-24 h-24 md:w-28 md:h-28 rounded-full border-2 ${borderColors[rank]} object-cover bg-black`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                style={{
                  transform: "translateZ(80px)",
                }}
              />

              <motion.div
                className={`absolute inset-0 rounded-full border-2 ${borderColors[rank]}`}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              />
            </motion.div>

            <motion.div
              className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full ${badgeColors[rank]} flex items-center justify-center font-black text-xl shadow-2xl border-2 border-black`}
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
              }}
              style={{
                transform: "translateZ(100px)",
              }}
            >
              {rank}
            </motion.div>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-white text-center uppercase tracking-wider drop-shadow-lg">
            {username}
          </h3>

          <div className="px-3 py-1.5 bg-white/10 rounded-full backdrop-blur-sm border border-white/20">
            <span className="text-xs font-bold text-white/80 uppercase tracking-widest">WAGERED</span>
          </div>

          <motion.div
            className="text-3xl md:text-4xl font-black text-white drop-shadow-lg"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
            }}
            style={{
              transform: "translateZ(60px)",
            }}
          >
            ${formatWager(wagered)}
          </motion.div>
        </div>

        <motion.button
          className={`w-full py-3 md:py-4 rounded-lg font-bold text-lg md:text-xl ${buttonColors[rank]} transition-all relative z-10`}
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{ scale: 0.98 }}
          style={{
            transform: "translateZ(70px)",
          }}
        >
          {prize}
        </motion.button>
      </div>
    </motion.div>
  )
}
