"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { CounterAnimation } from "@/components/counter-animation"
import { Countdown } from "@/components/countdown"
import { Card } from "@/components/ui/card"
import { PodiumBox } from "@/components/podium-box"
import { Trophy, Crown, AlertCircle } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface LeaderboardEntry {
  rank: number
  username: string
  avatar?: string
  wagered: number
  tickets: number
}

const formatWager = (amount: number): string => {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export default function LeaderboardPage() {
  const [shockLeaderboard, setShockLeaderboard] = useState<LeaderboardEntry[]>([])
  const [packdrawLeaderboard, setPackdrawLeaderboard] = useState<LeaderboardEntry[]>([])
  const [packrushLeaderboard, setPackrushLeaderboard] = useState<LeaderboardEntry[]>([])
  const [upgraderLeaderboard, setUpgraderLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("shock")

  useEffect(() => {
    const fetchLeaderboards = async () => {
      try {
        const shockResponse = await fetch("/api/leaderboard")
        const shockData = await shockResponse.json()

        if (shockData.success) {
          setShockLeaderboard(shockData.leaderboard)
        }

        const packdrawResponse = await fetch("/api/packdraw-leaderboard")
        const packdrawData = await packdrawResponse.json()

        if (packdrawData.success) {
          setPackdrawLeaderboard(packdrawData.leaderboard)
        }

        const packrushResponse = await fetch("/api/packrush-leaderboard")
        const packrushData = await packrushResponse.json()

        if (packrushData.success) {
          setPackrushLeaderboard(packrushData.leaderboard)
        }

        const upgraderResponse = await fetch("/api/upgrader-leaderboard")
        const upgraderData = await upgraderResponse.json()

        if (upgraderData.success) {
          setUpgraderLeaderboard(upgraderData.leaderboard)
        }
      } catch (error) {
        console.error("Failed to fetch leaderboards:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaderboards()
    const interval = setInterval(fetchLeaderboards, 30000)

    return () => clearInterval(interval)
  }, [])

  const currentLeaderboard = activeTab === "shock" ? shockLeaderboard : activeTab === "packdraw" ? packdrawLeaderboard : activeTab === "packrush" ? packrushLeaderboard : upgraderLeaderboard
  const prizePool = activeTab === "shock" ? 2000 : 1000
  const endDate = activeTab === "shock" ? "2026-02-19T17:00:00.000Z" : activeTab === "packdraw" ? "2026-02-12T17:00:00.000Z" : activeTab === "packrush" ? "2026-02-23T17:00:00.000Z" : "2026-03-01T17:00:00.000Z"
  const startDateDisplay = activeTab === "shock" ? "January 16, 2026" : activeTab === "packdraw" ? "January 10, 2026" : activeTab === "packrush" ? "January 20, 2026" : "January 30, 2026"
  const endDateDisplay =
    activeTab === "shock" ? "February 19, 2026 at 12:00 PM EST" : activeTab === "packdraw" ? "February 12, 2026 at 12:00 PM EST" : activeTab === "packrush" ? "February 23, 2026 at 12:00 PM EST" : "March 1, 2026 at 12:00 PM EST"
  const platform = activeTab === "shock" ? "Shock.com" : activeTab === "packdraw" ? "Packdraw.com" : activeTab === "packrush" ? "Packrush.com" : "Upgrader.com"

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 md:h-6 md:w-6 text-yellow-400" />
      case 2:
        return <Trophy className="h-5 w-5 md:h-6 md:w-6 text-gray-400" />
      case 3:
        return <Trophy className="h-5 w-5 md:h-6 md:w-6 text-orange-500" />
      default:
        return <span className="text-base md:text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getPrizeAmount = (rank: number): string => {
    if (activeTab === "shock") {
      const prizes: { [key: number]: string } = {
        1: "$1,000",
        2: "$400",
        3: "$200",
        4: "$125",
        5: "$100",
        6: "$75",
        7: "$25",
        8: "$25",
        9: "$25",
        10: "$25",
      }
      return prizes[rank] || "-"
    } else {
      // Same prizes for both Packdraw and Packrush
      const prizes: { [key: number]: string } = {
        1: "$500",
        2: "$250",
        3: "$150",
        4: "$50",
        5: "$25",
        6: "$15",
        7: "$10",
      }
      return prizes[rank] || "-"
    }
  }

  const top3 = currentLeaderboard.slice(0, 3)
  const topUser = top3.find((u) => u.rank === 1)
  const secondUser = top3.find((u) => u.rank === 2)
  const thirdUser = top3.find((u) => u.rank === 3)

  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <main className="min-h-screen pt-16 md:pt-20">
        <div className="container mx-auto px-3 md:px-4 py-4 md:py-8 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 md:space-y-6 lg:space-y-8"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-6">
                <TabsTrigger value="shock" className="text-sm md:text-base">
                  <img src="/images/shock-20banner.png" alt="Shock" className="h-5 md:h-7 lg:h-9 w-auto mx-auto" />
                </TabsTrigger>
                <TabsTrigger value="packdraw" className="text-sm md:text-base">
                  <img
                    src="/images/image-removebg-preview-20-202026-01.png"
                    alt="Packdraw"
                    className="h-5 md:h-7 lg:h-9 w-auto mx-auto"
                  />
                </TabsTrigger>
                <TabsTrigger value="packrush" className="text-sm md:text-base">
                  <img
                    src="/images/pack-rush-logo.png"
                    alt="Packrush"
                    className="h-5 md:h-7 lg:h-9 w-auto mx-auto"
                  />
                </TabsTrigger>
                <TabsTrigger value="upgrader" className="text-sm md:text-base">
                  <img
                    src="/images/upgrader-logo.png"
                    alt="Upgrader"
                    className="h-5 md:h-7 lg:h-9 w-auto mx-auto"
                  />
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4 md:space-y-6 lg:space-y-8"
                >
                  <div className="text-center space-y-2 md:space-y-3 lg:space-y-4 px-3">
                    <div className="flex justify-center mb-4">
                      {activeTab === "shock" ? (
                        <img src="/images/shock-20banner.png" alt="Shock" className="h-16 md:h-20 lg:h-24 w-auto" />
                      ) : activeTab === "packdraw" ? (
                        <img
                          src="/images/image-removebg-preview-20-202026-01.png"
                          alt="Packdraw"
                          className="h-16 md:h-20 lg:h-24 w-auto"
                        />
                      ) : activeTab === "packrush" ? (
                        <img
                          src="/images/pack-rush-logo.png"
                          alt="Packrush"
                          className="h-16 md:h-20 lg:h-24 w-auto"
                        />
                      ) : (
                        <img
                          src="/images/upgrader-logo.png"
                          alt="Upgrader"
                          className="h-16 md:h-20 lg:h-24 w-auto"
                        />
                      )}
                    </div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-balance">
                      <span className="text-primary neon-text">
                        <CounterAnimation
                          value={prizePool}
                          prefix="$"
                          duration={1.5}
                          decimals={0}
                          className="inline-block"
                        />
                      </span>{" "}
                      <span className="text-foreground">Leaderboard</span>
                    </h1>
                    <p className="text-sm md:text-base lg:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                      Compete for massive prizes! Use code <span className="text-primary font-bold">COPPUS</span> on{" "}
                      {platform} to join.
                    </p>
                  </div>

                  <div className="max-w-4xl mx-auto text-center space-y-2 md:space-y-3 lg:space-y-4 px-3">
                    <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">Competition Ends In</h2>
                    <Countdown endDate={endDate} />
                    <p className="text-xs md:text-sm text-muted-foreground">{endDateDisplay}</p>
                  </div>

                  <div className="max-w-4xl mx-auto px-3 md:px-4">
                    <Card className="bg-red-950/30 backdrop-blur-sm border border-red-500/50 p-3 md:p-4 lg:p-6">
                      <div className="flex gap-2 md:gap-3 lg:gap-4">
                        <AlertCircle className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-red-500 flex-shrink-0 mt-0.5 md:mt-1" />
                        <div className="space-y-1 md:space-y-2">
                          <h3 className="text-sm md:text-base lg:text-lg font-bold text-foreground">Important Rules</h3>
                          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                            All wagers only count under code <span className="text-primary font-bold">"COPPUS"</span> on{" "}
                            <span className="text-primary font-bold">{platform}</span>. Wager abuse will be voided and
                            may result in disqualification.
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>

                  <div className="relative max-w-7xl mx-auto mb-6 md:mb-12 lg:mb-16 px-3 md:px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 items-end">
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex justify-center md:mb-12 lg:mb-16"
                      >
                        {secondUser && (
                          <PodiumBox
                            rank={2}
                            username={secondUser.username}
                            avatar={secondUser.avatar}
                            wagered={secondUser.wagered}
                            prize={getPrizeAmount(2)}
                            delay={0.1}
                          />
                        )}
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0 }}
                        className="flex justify-center relative z-10"
                      >
                        {topUser && (
                          <PodiumBox
                            rank={1}
                            username={topUser.username}
                            avatar={topUser.avatar}
                            wagered={topUser.wagered}
                            prize={getPrizeAmount(1)}
                            delay={0}
                          />
                        )}
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center md:mb-12 lg:mb-16"
                      >
                        {thirdUser && (
                          <PodiumBox
                            rank={3}
                            username={thirdUser.username}
                            avatar={thirdUser.avatar}
                            wagered={thirdUser.wagered}
                            prize={getPrizeAmount(3)}
                            delay={0.2}
                          />
                        )}
                      </motion.div>
                    </div>
                  </div>

                  <div className="max-w-4xl mx-auto px-3 md:px-4">
                    <div className="bg-black/80 backdrop-blur-md border-2 border-primary/40 rounded-xl md:rounded-2xl overflow-hidden shadow-2xl shadow-primary/30">
                      <div className="p-4 md:p-6 border-b-2 border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent relative overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
                          animate={{
                            x: ["-100%", "100%"],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                          }}
                        />
                        <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-foreground relative z-10 flex items-center gap-2 md:gap-3">
                          <Trophy className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 text-primary" />
                          Top Competitors
                        </h2>
                      </div>

                      {loading ? (
                        <div className="p-6 md:p-8 lg:p-12 text-center">
                          <div className="inline-block h-6 w-6 md:h-8 md:w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
                          <p className="mt-3 md:mt-4 text-xs md:text-sm lg:text-base text-muted-foreground">
                            Loading leaderboard...
                          </p>
                        </div>
                      ) : currentLeaderboard.length === 0 ? (
                        <div className="p-6 md:p-8 lg:p-12 text-center">
                          <Trophy className="h-8 w-8 md:h-10 md:w-10 lg:h-12 lg:w-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
                          <p className="text-xs md:text-sm lg:text-base text-muted-foreground">
                            No competitors yet. Be the first!
                          </p>
                        </div>
                      ) : (
                        <div className="divide-y divide-primary/20">
                          {currentLeaderboard.slice(3, 10).map((entry, index) => (
                            <motion.div
                              key={entry.username}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: index * 0.05 }}
                              className="p-3 md:p-4 lg:p-6 hover:bg-primary/10 transition-all duration-300 relative group"
                            >
                              <motion.div
                                className="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
                                initial={{ scaleY: 0 }}
                                whileHover={{ scaleY: 1 }}
                                transition={{ duration: 0.3 }}
                              />
                              <div className="flex items-center justify-between gap-2 md:gap-3 lg:gap-4">
                                <div className="flex items-center gap-2 md:gap-3 lg:gap-4 flex-1 min-w-0">
                                  <div className="flex items-center justify-center w-6 md:w-8 lg:w-12 flex-shrink-0">
                                    {getRankIcon(entry.rank)}
                                  </div>

                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs md:text-sm lg:text-lg font-bold text-foreground truncate">
                                      {entry.username}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 md:gap-4 lg:gap-6 flex-shrink-0">
                                  <div className="text-right">
                                    <p className="text-[9px] md:text-[10px] lg:text-sm text-muted-foreground uppercase tracking-wide">
                                      Wagered
                                    </p>
                                    <p className="text-xs md:text-sm lg:text-xl font-bold text-foreground">
                                      ${formatWager(entry.wagered)}
                                    </p>
                                  </div>
                                  <div className="text-right min-w-[40px] md:min-w-[50px] lg:min-w-[80px]">
                                    <p className="text-[9px] md:text-[10px] lg:text-sm text-muted-foreground uppercase tracking-wide">
                                      Prize
                                    </p>
                                    <p className="text-xs md:text-sm lg:text-xl font-bold text-primary">
                                      {getPrizeAmount(entry.rank)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>

                    <Card className="mt-3 md:mt-4 lg:mt-6 bg-primary/10 backdrop-blur-sm border border-primary/30 p-3 md:p-4 lg:p-6 shadow-lg">
                      <h3 className="text-sm md:text-base lg:text-lg font-bold text-foreground mb-2">How to Join</h3>
                      <ol className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
                        <li>1. Visit {platform} and create an account</li>
                        <li>
                          2. Use code <span className="text-primary font-bold">COPPUS</span> when placing wagers
                        </li>
                        <li>3. Watch Coppus live on Kick and participate during the stream</li>
                        <li>4. Climb the leaderboard and win prizes!</li>
                      </ol>
                    </Card>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  )
}
