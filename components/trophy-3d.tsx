"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface Trophy3DProps {
  rank: 1 | 2 | 3
  className?: string
}

export function Trophy3D({ rank, className = "" }: Trophy3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height
    let rotation = 0

    const colors = {
      1: { primary: "#FFD700", secondary: "#FFA500", glow: "rgba(255, 215, 0, 0.5)" }, // Gold
      2: { primary: "#C0C0C0", secondary: "#A8A8A8", glow: "rgba(192, 192, 192, 0.5)" }, // Silver
      3: { primary: "#CD7F32", secondary: "#B87333", glow: "rgba(205, 127, 50, 0.5)" }, // Bronze
    }

    const color = colors[rank]

    const drawTrophy = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.save()
      ctx.translate(width / 2, height / 2)

      // Apply 3D rotation effect
      const scale = Math.cos(rotation) * 0.3 + 0.7

      // Shadow/glow
      ctx.shadowColor = color.glow
      ctx.shadowBlur = 20
      ctx.shadowOffsetX = 0
      ctx.shadowOffsetY = 0

      // Trophy cup
      ctx.beginPath()
      ctx.fillStyle = color.primary
      ctx.ellipse(0, -20, 30 * scale, 35, 0, 0, Math.PI * 2)
      ctx.fill()

      // Trophy handles
      ctx.beginPath()
      ctx.strokeStyle = color.secondary
      ctx.lineWidth = 4
      ctx.arc(-25 * scale, -20, 15, 0, Math.PI)
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(25 * scale, -20, 15, 0, Math.PI)
      ctx.stroke()

      // Trophy stem
      ctx.fillStyle = color.secondary
      ctx.fillRect(-8 * scale, 10, 16 * scale, 20)

      // Trophy base
      ctx.beginPath()
      ctx.fillStyle = color.primary
      ctx.ellipse(0, 35, 25 * scale, 8, 0, 0, Math.PI * 2)
      ctx.fill()

      // Rank number
      ctx.shadowBlur = 0
      ctx.fillStyle = "#000"
      ctx.font = "bold 24px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(rank.toString(), 0, -20)

      ctx.restore()

      rotation += 0.02
      requestAnimationFrame(drawTrophy)
    }

    drawTrophy()
  }, [rank])

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={className}
    >
      <canvas ref={canvasRef} width={120} height={120} className="w-full h-full" />
    </motion.div>
  )
}
