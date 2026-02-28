"use client"

import { useEffect, useState } from "react"

export function TypoBackground() {
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    const mobile = window.innerWidth < 768 || "ontouchstart" in window
    setIsMobile(mobile)
  }, [])

  const gridStyle = {
    backgroundImage: `
      linear-gradient(rgba(255, 255, 255, ${isMobile ? 0.01 : 0.015}) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, ${isMobile ? 0.01 : 0.015}) 1px, transparent 1px)
    `,
    backgroundSize: isMobile ? "60px 60px" : "40px 40px",
  }

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-0">
      <div className="absolute inset-0" style={gridStyle} />
    </div>
  )
}
