"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TypoBackground } from "@/components/typo-background"
import Image from "next/image"
import { useEffect, useState, useCallback, useRef } from "react"
import { ChevronRight, ChevronDown, Copy, Check, Info, X } from "lucide-react"

interface LeaderboardEntry {
  rank: number
  username: string
  wagered: number
  prize: number
}

// Format as $x,xxx (no decimals for prizes)
function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}

// Format wagered as $x,xxx.xx
function formatWager(n: number): string {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/* ── Rules Modal ── */
function RulesModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  const rules = [
    { rtp: "Games with RTP of 98% or lower", rate: "100%", color: "#3EC1F3", desc: "100% of wagered amount will count towards leaderboard" },
    { rtp: "Games with RTP above 98%", rate: "50%", color: "#FFD700", desc: "50% of wagered amount will count towards leaderboard" },
    { rtp: "Games with RTP of 99% or higher", rate: "10%", color: "#E5484D", desc: "10% of wagered amount will count towards leaderboard" },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg rounded-2xl p-6"
        style={{ background: "#0B1620", border: "1px solid rgba(62,193,243,0.2)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-foreground mb-2">Leaderboard Rules</h2>
        <p className="text-sm text-muted-foreground mb-5">Game wagering contribution rates based on RTP percentage</p>

        <div className="space-y-3">
          {rules.map((rule, i) => (
            <div key={i} className="rounded-xl p-4" style={{ background: "rgba(15,25,40,0.6)", border: "1px solid rgba(62,193,243,0.1)" }}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm" style={{ color: rule.color }}>{rule.rtp}</span>
                <span className="font-bold" style={{ color: rule.color }}>{rule.rate}</span>
              </div>
              <p className="text-xs text-muted-foreground">{rule.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-5 opacity-70">
          RTP (Return to Player) percentages determine how much of your wagers contribute to leaderboard rankings
        </p>
      </div>
    </div>
  )
}

/* ── Countdown Timer ── */
function CountdownTimer() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      // End date: March 31st 2026, 23:59:59
      const endDate = new Date(2026, 2, 31, 23, 59, 59)
      const diff = Math.max(0, endDate.getTime() - now.getTime())
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex items-center gap-0.5 text-base md:text-lg font-bold tabular-nums">
      <span className="text-foreground">{String(time.days).padStart(2, "0")}</span>
      <span className="text-muted-foreground/50 text-xs">D</span>
      <span className="text-muted-foreground/30 mx-0.5 md:mx-1">:</span>
      <span className="text-foreground">{String(time.hours).padStart(2, "0")}</span>
      <span className="text-muted-foreground/50 text-xs">H</span>
      <span className="text-muted-foreground/30 mx-0.5 md:mx-1">:</span>
      <span className="text-foreground">{String(time.minutes).padStart(2, "0")}</span>
      <span className="text-muted-foreground/50 text-xs">M</span>
      <span className="text-muted-foreground/30 mx-0.5 md:mx-1">:</span>
      <span className="text-foreground">{String(time.seconds).padStart(2, "0")}</span>
      <span className="text-muted-foreground/50 text-xs">S</span>
    </div>
  )
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<"current" | "last">("current")
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showRules, setShowRules] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const refreshRef = useRef<NodeJS.Timeout | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(`/api/leaderboard?period=${period}`)
      if (!res.ok) throw new Error("Failed")
      const data = await res.json()
      setEntries(data.entries || [])
    } catch {
      setError(true)
      setEntries([])
    } finally {
      setLoading(false)
    }
  }, [period])

  useEffect(() => {
    fetchData()
    refreshRef.current = setInterval(fetchData, 60_000)
    return () => {
      if (refreshRef.current) clearInterval(refreshRef.current)
    }
  }, [fetchData])

  useEffect(() => {
    setShowAll(false)
  }, [period])

  const copyCode = () => {
    navigator.clipboard.writeText("ONZKI")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const top3 = entries.slice(0, 3)
  const rest = showAll ? entries.slice(3) : entries.slice(3, 10)
  const hasMore = entries.length > 10
  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <TypoBackground />
      <Header />

      {/* HERO */}
      <section className="relative pt-16 pb-4 md:pt-24 md:pb-6 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <div className="text-center">
            {/* Stake logo on top */}
            <div className="mb-3 md:mb-4">
              <Image src="/images/stake-logo.png" alt="Stake" width={100} height={32} className="h-6 md:h-8 w-auto object-contain invert mx-auto" unoptimized />
            </div>

            {/* $2,000 */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-1 leading-none tracking-tight" style={{
              color: "#FFD54F",
              textShadow: "0 2px 0 #D4A017, 0 4px 0 #B8860B, 0 6px 15px rgba(0,0,0,0.4)"
            }}>
              $2,000
            </h1>

            {/* Monthly Leaderboard */}
            <p className="text-lg sm:text-xl md:text-3xl font-bold text-foreground mb-3 tracking-tight uppercase">
              Monthly <span className="text-[#3EC1F3]">Leaderboard</span>
            </p>

            {/* x ONZKI */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-muted-foreground font-bold text-xs">x</span>
              <Image src="/images/onzki-logo.webp" alt="Onzki" width={28} height={28} className="w-6 h-6 md:w-7 md:h-7 rounded-full" unoptimized />
              <span className="text-foreground font-bold text-xs md:text-sm">ONZKI</span>
            </div>

            {/* Timer */}
            <div className="inline-flex flex-col items-center gap-1 px-4 md:px-6 py-3 md:py-4 rounded-xl mb-4" style={{ background: "rgba(17,28,38,0.8)", border: "1px solid rgba(62,193,243,0.12)" }}>
              <span className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider">Resets In</span>
              <CountdownTimer />
            </div>

            {/* Period tabs + Rules */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 md:gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl" style={{ background: "rgba(15,25,40,0.6)", border: "1px solid rgba(62,193,243,0.15)" }}>
                <button
                  type="button"
                  onClick={() => setPeriod("current")}
                  className={`px-4 md:px-5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all ${period === "current" ? "text-[#0B1620] font-bold" : "text-muted-foreground hover:text-foreground"}`}
                  style={period === "current" ? { background: "linear-gradient(180deg, #3EC1F3, #2BA9E0)" } : {}}
                >
                  This Month
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod("last")}
                  className={`px-4 md:px-5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all ${period === "last" ? "text-[#0B1620] font-bold" : "text-muted-foreground hover:text-foreground"}`}
                  style={period === "last" ? { background: "linear-gradient(180deg, #3EC1F3, #2BA9E0)" } : {}}
                >
                  Last Month
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowRules(true)}
                className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                style={{ background: "rgba(15,25,40,0.6)", border: "1px solid rgba(62,193,243,0.15)" }}
              >
                <Info className="w-3.5 h-3.5 md:w-4 md:h-4" />
                Rules
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERBOARD CONTENT */}
      <section className="container mx-auto px-3 md:px-4 pb-16 md:pb-20 relative z-10 max-w-3xl">
        {loading && (
          <div className="text-center py-12 md:py-16">
            <div className="w-7 h-7 md:w-8 md:h-8 border-2 border-[#3EC1F3] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-muted-foreground text-xs md:text-sm">Loading leaderboard...</p>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-12 md:py-16">
            <p className="text-muted-foreground mb-3 text-sm">Failed to load data.</p>
            <button type="button" onClick={fetchData} className="text-[#3EC1F3] hover:underline text-sm font-medium">Try again</button>
          </div>
        )}

        {!loading && !error && entries.length === 0 && (
          <div className="text-center py-12 md:py-16">
            <p className="text-muted-foreground text-sm">No data available for this period.</p>
          </div>
        )}

        {!loading && !error && top3.length > 0 && (
          <>
            {/* ── Top 3 Podium ── */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 md:gap-4 mt-4 mb-6 md:mb-8 items-end px-1">
              {podiumOrder.map((entry, i) => {
                if (!entry) return <div key={i} />
                const podiumRank = top3.length >= 3 ? [2, 1, 3][i] : entry.rank
                const isFirst = podiumRank === 1
                const prizeColor = podiumRank === 1 ? "#FFD54F" : podiumRank === 2 ? "#E8F0F8" : "#FF9F43"
                const badgeGradient = podiumRank === 1 ? "linear-gradient(135deg, #FFD54F, #F0B429)" : podiumRank === 2 ? "linear-gradient(135deg, #C0C0C0, #9CA3AF)" : "linear-gradient(135deg, #FF9F43, #E67E22)"

                return (
                  <div
                    key={entry.rank}
                    className={`relative rounded-xl md:rounded-2xl text-center flex flex-col items-center ${isFirst ? "px-2 py-3 sm:p-4 md:p-6 -mt-3 md:-mt-4" : "px-2 py-3 sm:p-3 md:p-5"}`}
                    style={{
                      background: "rgba(17,28,38,0.95)",
                      border: isFirst ? "1px solid rgba(255,213,79,0.3)" : "1px solid rgba(62,193,243,0.12)",
                    }}
                  >
                    {/* Rank badge */}
                    <div
                      className={`rounded-full flex items-center justify-center font-black mb-2 md:mb-3 ${isFirst ? "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 text-xs md:text-sm" : "w-6 h-6 sm:w-7 sm:h-7 text-[10px] md:text-xs"}`}
                      style={{ background: badgeGradient, color: "#0B1620" }}
                    >
                      {podiumRank}
                    </div>

                    {/* Avatar */}
                    <div className={`rounded-full overflow-hidden mb-2 ${isFirst ? "w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16" : "w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"}`}>
                      <Image src="/images/onzki-logo.webp" alt="" width={64} height={64} className="w-full h-full object-cover" unoptimized />
                    </div>

                    {/* Name */}
                    <p className={`font-bold text-foreground truncate w-full mb-1.5 md:mb-2 ${isFirst ? "text-xs sm:text-sm md:text-base" : "text-[10px] sm:text-xs md:text-sm"}`}>
                      {entry.username}
                    </p>

                    {/* Wagered */}
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] text-muted-foreground/50 uppercase tracking-wider">Wagered</p>
                    <p className={`font-semibold text-muted-foreground mb-2 md:mb-3 ${isFirst ? "text-[10px] sm:text-xs md:text-sm" : "text-[9px] sm:text-[10px] md:text-xs"}`}>
                      {formatWager(entry.wagered)}
                    </p>

                    {/* Prize */}
                    <p className="text-[8px] sm:text-[9px] md:text-[10px] text-muted-foreground/50 uppercase tracking-wider">Prize</p>
                    <span className={`font-black ${isFirst ? "text-base sm:text-lg md:text-2xl" : "text-sm sm:text-base md:text-xl"}`} style={{ color: prizeColor }}>
                      {formatMoney(entry.prize)}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* ── Ranks 4+ Table ── */}
            {rest.length > 0 && (
              <div className="rounded-xl md:rounded-2xl overflow-hidden" style={{ background: "rgba(17,28,38,0.9)", border: "1px solid rgba(62,193,243,0.1)" }}>
                {/* Header - desktop only */}
                <div className="hidden md:grid grid-cols-[60px_1fr_1fr_100px] px-4 py-3 text-xs text-muted-foreground/60 uppercase tracking-wider font-medium" style={{ borderBottom: "1px solid rgba(62,193,243,0.08)" }}>
                  <span>Rank</span>
                  <span>Player</span>
                  <span className="text-right">Wagered</span>
                  <span className="text-right">Prize</span>
                </div>
                {rest.map((entry) => (
                  <div
                    key={entry.rank}
                    className="grid grid-cols-[32px_1fr_auto] md:grid-cols-[60px_1fr_1fr_100px] px-2.5 md:px-4 py-2.5 md:py-3 items-center gap-2 md:gap-0"
                    style={{ borderBottom: "1px solid rgba(62,193,243,0.05)" }}
                  >
                    <span className="text-xs md:text-sm font-semibold text-muted-foreground/70 tabular-nums">{entry.rank}</span>
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-6 h-6 md:w-7 md:h-7 rounded-full overflow-hidden flex-shrink-0">
                        <Image src="/images/onzki-logo.webp" alt="" width={28} height={28} className="w-full h-full object-cover" unoptimized />
                      </div>
                      <span className="font-medium text-foreground text-xs md:text-sm truncate">{entry.username}</span>
                    </div>
                    <div className="flex flex-col items-end gap-0.5 md:contents text-right">
                      <span className="text-[10px] md:text-sm text-muted-foreground tabular-nums">{formatWager(entry.wagered)}</span>
                      <span className="text-xs md:text-sm font-semibold text-[#4ADE80] tabular-nums">{entry.prize > 0 ? formatMoney(entry.prize) : "--"}</span>
                    </div>
                  </div>
                ))}

                {/* Show More */}
                {hasMore && !showAll && (
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="w-full py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hover:text-foreground flex items-center justify-center gap-2 transition-colors"
                    style={{ borderTop: "1px solid rgba(62,193,243,0.08)" }}
                  >
                    Show More
                    <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {/* Join CTA */}
        {!loading && (
          <div className="mt-8 md:mt-10 text-center">
            <a
              href="https://stake.com/?c=onzki"
              target="_blank"
              rel="noopener noreferrer"
              className="lb-cta-btn inline-flex items-center gap-2 px-5 md:px-8 py-2.5 md:py-3 rounded-xl font-bold text-[#0B1620] text-xs md:text-base transition-all hover:scale-105"
            >
              Join the Leaderboard
              <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </a>
            <button type="button" onClick={copyCode} className="flex items-center gap-2 mx-auto mt-3 md:mt-4 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors">
              <span>Code:</span>
              <span className="font-bold text-foreground tracking-wider">ONZKI</span>
              {copied ? <Check className="w-3 h-3 md:w-3.5 md:h-3.5 text-green-400" /> : <Copy className="w-3 h-3 md:w-3.5 md:h-3.5" />}
            </button>
          </div>
        )}
      </section>

      <Footer />
      <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
    </main>
  )
}
