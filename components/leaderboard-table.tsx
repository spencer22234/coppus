"use client"

import { AnimateOnScroll } from "./animate-on-scroll"
import { useLeaderboard } from "@/hooks/use-leaderboard"

export function LeaderboardTable() {
  const { leaderboard, isLoading } = useLeaderboard()

  // Get ranks 4-10
  const tableData = leaderboard.slice(3, 10)

  const formatWagered = (wagered: number) => {
    if (wagered >= 1000000) {
      return `${(wagered / 1000000).toFixed(2)}M`
    }
    if (wagered >= 1000) {
      return `${(wagered / 1000).toFixed(2)}K`
    }
    return wagered.toFixed(2)
  }

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto py-10">
        <div className="animate-pulse text-center text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (tableData.length === 0) {
    return null
  }

  return (
    <AnimateOnScroll delay={200}>
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#0f0f1a]/80 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Player
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Wagered
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((player) => (
                  <tr
                    key={player.rank}
                    className="border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <span className="text-muted-foreground font-mono text-xs sm:text-sm">{player.rank}</span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <span className="text-white/80 font-medium text-xs sm:text-sm">{player.username}</span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                      <span className="font-mono text-white/60 text-xs sm:text-sm">
                        ${formatWagered(player.wagered)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AnimateOnScroll>
  )
}
