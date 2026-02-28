"use client"

import Link from "next/link"
import { Trophy, ChevronRight, Clock } from "lucide-react"
import { useEffect, useState } from "react"
import { AnimateOnScroll } from "./animate-on-scroll"

function MiniCountdown() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 1)
      const diff = Math.max(0, end.getTime() - now.getTime())
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      setTime(`${d}d ${h}h left`)
    }
    tick()
    const id = setInterval(tick, 60000)
    return () => clearInterval(id)
  }, [])

  return <span>{time || "..."}</span>
}

export function LeaderboardPromo() {
  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-[1100px]">
        <AnimateOnScroll direction="up">
          <div className="max-w-4xl mx-auto rounded-2xl relative overflow-hidden" style={{ background: "#111C26", border: "1px solid rgba(62,193,243,0.15)" }}>
            {/* Subtle top-edge highlight */}
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(62,193,243,0.25), transparent)" }} />

            <div className="p-8 md:p-12 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Left */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ background: "rgba(62,193,243,0.08)", border: "1px solid rgba(62,193,243,0.15)" }}>
                  <Trophy className="w-3 h-3 text-[#3EC1F3]" />
                  <span className="text-[10px] font-semibold tracking-wider uppercase text-[#3EC1F3]">Monthly Competition</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight text-balance">
                  <span style={{ color: "#FFD54F" }}>$2,000</span> Monthly Leaderboard
                </h2>
                <p className="text-muted-foreground text-sm md:text-base mb-6 max-w-md leading-relaxed">
                  Wager on Stake using code ONZKI to climb the ranks. Top 10 players split $2K in prizes every month.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Link
                    href="/leaderboard"
                    className="lb-join-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-[#0B1620] text-sm transition-all hover:scale-105 hover:-translate-y-0.5"
                  >
                    View Leaderboard
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-[#3EC1F3]" />
                    <MiniCountdown />
                  </div>
                </div>
              </div>

              {/* Right - abstract podium bars */}
              <div className="flex items-end gap-2.5 flex-shrink-0" aria-hidden="true">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-muted-foreground" style={{ background: "#1A2C3A", border: "1px solid rgba(62,193,243,0.1)" }}>2</div>
                  <div className="w-14 rounded-t-xl" style={{ height: 56, background: "#1A2C3A", border: "1px solid rgba(62,193,243,0.08)", borderBottom: "none" }} />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-base font-black text-[#0B1620]" style={{ background: "linear-gradient(135deg, #3EC1F3, #2BA9E0)" }}>1</div>
                  <div className="w-14 rounded-t-xl" style={{ height: 76, background: "linear-gradient(180deg, rgba(62,193,243,0.12), transparent)", border: "1px solid rgba(62,193,243,0.2)", borderBottom: "none" }} />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-muted-foreground" style={{ background: "#1A2C3A", border: "1px solid rgba(62,193,243,0.1)" }}>3</div>
                  <div className="w-14 rounded-t-xl" style={{ height: 40, background: "#1A2C3A", border: "1px solid rgba(62,193,243,0.06)", borderBottom: "none" }} />
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
