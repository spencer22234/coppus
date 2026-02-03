"use client"

import Image from "next/image"
import { Trophy, Medal, Award, DollarSign } from "lucide-react"

const archiveData = {
  period: "November 9, 2025 - December 11, 2025",
  totalPrizePool: 2000,
  totalWagered: 534217.21,
  leaderboard: [
    { rank: 1, username: "steviee", wagered: 192318.2, prize: 1000 },
    { rank: 2, username: "itsIon", wagered: 74790.41, prize: 400 },
    { rank: 3, username: "Hellcatraz", wagered: 53421.72, prize: 200 },
    { rank: 4, username: "Wayneop", wagered: 48079.55, prize: 125 },
    { rank: 5, username: "coppusyash", wagered: 42737.38, prize: 100 },
    { rank: 6, username: "kurt", wagered: 37395.2, prize: 75 },
    { rank: 7, username: "sav2lonkick", wagered: 32053.03, prize: 25 },
    { rank: 8, username: "BigKokGamba", wagered: 21368.69, prize: 25 },
    { rank: 9, username: "CUTWATER", wagered: 18697.6, prize: 25 },
    { rank: 10, username: "j0ta", wagered: 13355.43, prize: 25 },
  ],
}

export default function ShockArchivePage() {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-400" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-300" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-gray-400">#{rank}</span>
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 border-yellow-500/50"
      case 2:
        return "bg-gradient-to-r from-gray-400/20 to-gray-500/10 border-gray-400/50"
      case 3:
        return "bg-gradient-to-r from-amber-600/20 to-amber-700/10 border-amber-600/50"
      default:
        return "bg-zinc-900/50 border-zinc-700/50"
    }
  }

  const formatNumber = (num: number) => {
    return num.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Image
              src="/images/shock-20banner.png"
              alt="Shock Logo"
              width={200}
              height={80}
              className="object-contain"
            />
          </div>
          <p className="text-2xl font-semibold text-green-400 mb-2">COMPLETED</p>
          <p className="text-xl text-gray-400">{archiveData.period}</p>
          <div className="mt-4 flex items-center justify-center gap-8">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Total Prize Pool</p>
              <p className="text-3xl font-bold text-green-400">${formatNumber(archiveData.totalPrizePool)}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Total Wagered</p>
              <p className="text-3xl font-bold text-yellow-400">${formatNumber(archiveData.totalWagered)}</p>
            </div>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-4 bg-zinc-800/50 border-b border-zinc-700 font-semibold text-gray-300">
            <div>Rank</div>
            <div>Username</div>
            <div className="text-right">Wagered</div>
            <div className="text-right">Prize</div>
          </div>

          {archiveData.leaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`grid grid-cols-4 gap-4 p-4 border-b border-zinc-800 items-center ${getRankBg(entry.rank)}`}
            >
              <div className="flex items-center gap-2">{getRankIcon(entry.rank)}</div>
              <div className="text-white font-medium text-lg">{entry.username}</div>
              <div className="text-right text-yellow-400 font-semibold text-lg">${formatNumber(entry.wagered)}</div>
              <div className="text-right flex items-center justify-end gap-1">
                <DollarSign className="h-5 w-5 text-green-400" />
                <span className="text-green-400 font-bold text-xl">{entry.prize.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500">
          <p>
            Referral Code: <span className="text-blue-400 font-semibold">COPPUS</span>
          </p>
          <p className="mt-2">coppus.gg</p>
        </div>
      </div>
    </div>
  )
}
