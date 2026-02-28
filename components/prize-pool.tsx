import { Trophy, Crown, Medal, Award } from "lucide-react"

export function PrizePool() {
  return (
    <div className="mb-12 card-float p-8 md:p-10 relative overflow-hidden">
      {/* Inner glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[150px] bg-primary/15 rounded-full blur-[60px]" />

      <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center shadow-[0_0_24px_-6px_oklch(0.55_0.2_260_/_0.5)]">
            <Trophy className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Monthly Prize Pool</h2>
            <p className="text-muted-foreground">Top wagerers share the rewards</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold stat-highlight">$250</div>
            <div className="text-sm text-muted-foreground font-medium">Total Pool</div>
          </div>
          <div className="h-14 w-px bg-border/50" />
          <div className="flex gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Crown className="w-4 h-4 text-yellow-500" />
                <span className="text-xl font-bold text-yellow-500">$125</span>
              </div>
              <div className="text-xs text-muted-foreground">1st Place</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Medal className="w-4 h-4 text-gray-400" />
                <span className="text-xl font-bold text-gray-400">$75</span>
              </div>
              <div className="text-xs text-muted-foreground">2nd Place</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Award className="w-4 h-4 text-amber-500" />
                <span className="text-xl font-bold text-amber-500">$50</span>
              </div>
              <div className="text-xs text-muted-foreground">3rd Place</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
