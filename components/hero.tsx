"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { HowItWorksModal } from "./how-it-works-modal"

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [showHowItWorks, setShowHowItWorks] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const floatingIcons = [
    { src: "/images/slot-1000x-star.png", style: { top: "15%", left: "3%", width: 60 }, delay: 0 },
    { src: "/images/slot-crown.png", style: { top: "20%", right: "4%", width: 55 }, delay: 1 },
    { src: "/images/slot-1000x-lotus.png", style: { bottom: "20%", right: "3%", width: 65 }, delay: 0.5 },
  ]

  return (
    <section className="relative overflow-hidden py-20 md:py-28">

      {/* Floating slot icons */}
      {floatingIcons.map((icon, index) => (
        <div
          key={index}
          className="absolute pointer-events-none hidden lg:block opacity-40"
          style={{
            ...icon.style,
            animation: `float-slot ${5 + index * 0.5}s ease-in-out infinite`,
            animationDelay: `${icon.delay}s`,
          }}
        >
          <Image
            src={icon.src || "/placeholder.svg"}
            alt=""
            width={icon.style.width}
            height={icon.style.width}
            className="w-auto h-auto drop-shadow-lg"
          />
        </div>
      ))}

      <div className="container mx-auto px-4 relative max-w-[1100px]">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full backdrop-blur-sm mb-6"
            style={{
              background: "rgba(62,193,243,0.08)",
              border: "1px solid rgba(62,193,243,0.2)",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
            }}
          >
            <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0" style={{ border: "2px solid rgba(62,193,243,0.4)" }}>
              <Image src="/images/onzki-logo.webp" alt="Onzki" width={28} height={28} className="w-full h-full object-cover" />
            </div>
            <span className="text-[#3EC1F3] text-xs font-semibold tracking-wider uppercase">Exclusive Rewards by Onzki</span>
          </div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem] font-black mb-3 leading-[0.95] tracking-tight"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0) scale(1)" : "translateY(40px) scale(0.95)",
              transition: "opacity 0.5s ease-out 0.1s, transform 0.5s ease-out 0.1s",
            }}
          >
            <span className="text-foreground">Claim Your </span>
            <span className="hero-free-3d relative inline-block">FREE<span className="free-underline" /></span>
            <span className="hero-amount-3d"> $21</span>
          </h1>

          <div className="h-6" />

          {/* CTA */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.5s ease-out 0.3s, transform 0.5s ease-out 0.3s",
            }}
          >
            <Link
              href="/free-21"
              className="btn-hero-primary text-lg md:text-xl px-10 md:px-14 py-4 md:py-5 h-auto font-bold"
            >
              Claim Your FREE $21
            </Link>
          </div>

          <div
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.5s ease-out 0.4s, transform 0.5s ease-out 0.4s",
            }}
          >
            <Button
              size="default"
              variant="outline"
              className="btn-secondary-kick text-sm px-6 py-2.5 h-auto bg-transparent opacity-70 hover:opacity-100"
              onClick={() => setShowHowItWorks(true)}
            >
              How it works
            </Button>
          </div>

          <HowItWorksModal isOpen={showHowItWorks} onClose={() => setShowHowItWorks(false)} />

          {/* Scroll indicator */}
          <div
            className="mt-10 flex flex-col items-center gap-1.5"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease-out 0.6s, transform 0.6s ease-out 0.6s",
            }}
          >
            <span className="text-muted-foreground/60 text-xs font-medium tracking-wider uppercase">Scroll Down</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground/50 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
