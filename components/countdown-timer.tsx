"use client"

import { useState, useEffect } from "react"

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const calculateTimeLeft = () => {
      const now = new Date()
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
      const diff = endOfMonth.getTime() - now.getTime()

      if (diff > 0) {
        return {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        }
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    setTimeLeft(calculateTimeLeft())

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return null
  }

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div className="text-center py-6 md:py-8">
      <p className="text-muted-foreground/60 text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-3">Resets In</p>
      <div className="font-mono text-xl sm:text-2xl md:text-3xl tracking-wider">
        <span className="text-white/90">{pad(timeLeft.days)}</span>
        <span className="text-white/30 mx-1">:</span>
        <span className="text-white/90">{pad(timeLeft.hours)}</span>
        <span className="text-white/30 mx-1">:</span>
        <span className="text-white/90">{pad(timeLeft.minutes)}</span>
        <span className="text-white/30 mx-1">:</span>
        <span className="text-white/90">{pad(timeLeft.seconds)}</span>
      </div>
    </div>
  )
}
