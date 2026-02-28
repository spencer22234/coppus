"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const slotIcons = [
  {
    src: "/images/image-removebg-preview-20-202025-12.png",
    position: "top-20 left-16",
    size: "w-36 h-36",
    rotate: -12,
  },
  {
    src: "/images/image-removebg-preview-20-202025-12.png",
    position: "top-32 right-20",
    size: "w-40 h-40",
    rotate: 8,
  },
  {
    src: "/images/image-removebg-preview-20-202025-12.png",
    position: "bottom-72 left-24",
    size: "w-28 h-28",
    rotate: 15,
  },
  {
    src: "/images/image-removebg-preview-20-202025-12.png",
    position: "bottom-80 right-28",
    size: "w-24 h-24",
    rotate: -8,
  },
]

export function FloatingSlots() {
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(true) // Default mobile

  useEffect(() => {
    const mobile = window.innerWidth < 768 || "ontouchstart" in window
    setIsMobile(mobile)
    if (!mobile) setMounted(true)
  }, [])

  if (isMobile) return null

  return (
    <>
      {slotIcons.map((icon, index) => (
        <div
          key={index}
          className={`absolute ${icon.position} ${icon.size} pointer-events-none z-10`}
          style={{
            opacity: mounted ? 0.9 : 0,
            transform: `rotate(${icon.rotate}deg)`,
            transition: "opacity 0.5s ease-out",
          }}
        >
          <Image src={icon.src || "/placeholder.svg"} alt="" fill className="object-contain" />
        </div>
      ))}
    </>
  )
}
