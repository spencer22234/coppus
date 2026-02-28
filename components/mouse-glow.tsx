"use client"

import { useEffect, useState } from "react"

export function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(true) // Default to mobile to prevent flash

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768 || "ontouchstart" in window || navigator.maxTouchPoints > 0
      setIsMobile(mobile)
    }
    checkMobile()

    if (typeof window !== "undefined" && window.innerWidth >= 768 && !("ontouchstart" in window)) {
      const handleMouseMove = (e: MouseEvent) => {
        setPosition({ x: e.clientX, y: e.clientY })
        if (!isVisible) setIsVisible(true)
      }

      window.addEventListener("mousemove", handleMouseMove, { passive: true })
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  if (isMobile) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-30" style={{ opacity: isVisible ? 1 : 0 }}>
      <div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          left: position.x - 200,
          top: position.y - 200,
          background: "radial-gradient(circle, oklch(0.55 0.2 260 / 0.06) 0%, transparent 70%)",
        }}
      />
    </div>
  )
}
