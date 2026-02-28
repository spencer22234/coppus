"use client"

import useSWR from "swr"

interface LeaderboardEntry {
  username: string
  wagered: number
}

interface LeaderboardData {
  data?: LeaderboardEntry[]
  error?: string
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useLeaderboard() {
  const { data, error, isLoading } = useSWR<LeaderboardData>("/api/leaderboard", fetcher, {
    refreshInterval: 900000, // Refresh every 15 minutes (900000ms)
    revalidateOnFocus: false,
  })

  // Transform API data to our format
  const leaderboard =
    data?.data
      ?.sort((a, b) => b.wagered - a.wagered)
      .map((entry, index) => ({
        rank: index + 1,
        username: entry.username,
        wagered: entry.wagered,
      })) || []

  return {
    leaderboard,
    isLoading,
    error,
  }
}
