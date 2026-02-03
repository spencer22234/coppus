"use client"

import { useState, useEffect } from "react"

interface CountdownProps {
  endDate: string
}

export function Countdown({ endDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const end = new Date(endDate).getTime()
      const difference = end - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [endDate, mounted])

  if (!mounted) {
    return (
      <div className="flex items-center justify-center gap-4 md:gap-6 flex-wrap">
        {[
          { label: "Days", value: 0 },
          { label: "Hours", value: 0 },
          { label: "Minutes", value: 0 },
          { label: "Seconds", value: 0 },
        ].map((unit, idx) => (
          <div key={unit.label} className="flex items-center gap-4 md:gap-6">
            <div className="text-center">
              <p className="text-3xl md:text-5xl font-black text-primary neon-text tabular-nums min-w-[3ch]">00</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                {unit.label}
              </p>
            </div>
            {idx < 3 && <span className="text-2xl md:text-4xl text-primary/50 font-bold px-1">:</span>}
          </div>
        ))}
      </div>
    )
  }

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ]

  return (
    <div className="flex items-center justify-center gap-4 md:gap-6 flex-wrap">
      {timeUnits.map((unit, idx) => (
        <div key={unit.label} className="flex items-center gap-4 md:gap-6">
          <div className="text-center">
            <p className="text-3xl md:text-5xl font-black text-primary neon-text tabular-nums min-w-[3ch]">
              {unit.value.toString().padStart(2, "0")}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground mt-1 font-medium uppercase tracking-wider">
              {unit.label}
            </p>
          </div>
          {idx < timeUnits.length - 1 && <span className="text-2xl md:text-4xl text-primary/50 font-bold px-1">:</span>}
        </div>
      ))}
    </div>
  )
}
