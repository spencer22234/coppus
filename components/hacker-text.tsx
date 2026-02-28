"use client"

import { useEffect, useState, useRef } from "react"

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
const finalText = "LEADERBOARD"

export function HackerText() {
  const [displayText, setDisplayText] = useState(finalText)
  const [isMobile, setIsMobile] = useState(true) // Default mobile
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const mobile = window.innerWidth < 768 || "ontouchstart" in window
    setIsMobile(mobile)

    if (mobile) return // Skip animation completely on mobile

    if (hasAnimated.current) return
    hasAnimated.current = true

    let iteration = 0
    const maxIterations = finalText.length

    const timer = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setDisplayText(
          finalText
            .split("")
            .map((char, index) => {
              if (index < iteration) return finalText[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join(""),
        )
        iteration += 0.5
        if (iteration >= maxIterations) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplayText(finalText)
        }
      }, 40)
    }, 300)

    return () => {
      clearTimeout(timer)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  if (isMobile) {
    return <h1 className="text-4xl md:text-7xl font-black tracking-tight text-white">{finalText}</h1>
  }

  return (
    <h1
      className="text-5xl md:text-7xl font-black tracking-tight cursor-pointer relative inline-block"
      style={{ fontFamily: "'Geist Mono', monospace" }}
    >
      <span
        className="relative text-white"
        style={{
          textShadow: "0 4px 0 #1a1a2e, 0 8px 16px rgba(0,0,0,0.4)",
        }}
      >
        {displayText}
      </span>
    </h1>
  )
}
