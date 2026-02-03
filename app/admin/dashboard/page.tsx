"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/animated-background"
import { Navbar } from "@/components/navbar"
import { Trophy, DollarSign, Edit, LogOut, Plus, Trash2, ChevronDown, ChevronUp, Save, X } from "lucide-react"

interface Leaderboard {
  id: string
  platform: string
  prize_amount: number
  is_active: boolean
}

interface Prize {
  id: string
  leaderboard_id: string
  place: number
  prize_amount: number
}

export default function AdminDashboard() {
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([])
  const [prizes, setPrizes] = useState<Record<string, Prize[]>>({})
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editingPrizeId, setEditingPrizeId] = useState<string | null>(null)
  const [editPrizeAmount, setEditPrizeAmount] = useState("")
  const [addingPlace, setAddingPlace] = useState<string | null>(null)
  const [newPlace, setNewPlace] = useState("")
  const [newPrizeAmount, setNewPrizeAmount] = useState("")
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    fetchLeaderboards()
  }, [])

  const checkAuth = async () => {
    const response = await fetch("/api/admin/check")
    const data = await response.json()
    if (!data.authenticated) {
      router.push("/admin")
    }
  }

  const fetchLeaderboards = async () => {
    try {
      const response = await fetch("/api/admin/leaderboards")
      const data = await response.json()
      if (data.success) {
        setLeaderboards(data.leaderboards)
        // Fetch prizes for each leaderboard
        for (const lb of data.leaderboards) {
          fetchPrizes(lb.id)
        }
      }
    } catch (error) {
      console.error("Failed to fetch leaderboards:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPrizes = async (leaderboardId: string) => {
    try {
      const response = await fetch(`/api/admin/prizes?leaderboard_id=${leaderboardId}`)
      const data = await response.json()
      if (data.success) {
        setPrizes((prev) => ({ ...prev, [leaderboardId]: data.prizes }))
      }
    } catch (error) {
      console.error("Failed to fetch prizes:", error)
    }
  }

  const handleUpdatePrize = async (prizeId: string, leaderboardId: string) => {
    try {
      const response = await fetch("/api/admin/prizes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prizeId, prize_amount: Number.parseInt(editPrizeAmount) }),
      })

      const data = await response.json()
      if (data.success) {
        fetchPrizes(leaderboardId)
        setEditingPrizeId(null)
        setEditPrizeAmount("")
      }
    } catch (error) {
      console.error("Failed to update prize:", error)
    }
  }

  const handleAddPrize = async (leaderboardId: string) => {
    try {
      const response = await fetch("/api/admin/prizes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leaderboard_id: leaderboardId,
          place: Number.parseInt(newPlace),
          prize_amount: Number.parseInt(newPrizeAmount),
        }),
      })

      const data = await response.json()
      if (data.success) {
        fetchPrizes(leaderboardId)
        setAddingPlace(null)
        setNewPlace("")
        setNewPrizeAmount("")
      }
    } catch (error) {
      console.error("Failed to add prize:", error)
    }
  }

  const handleDeletePrize = async (prizeId: string, leaderboardId: string) => {
    if (!confirm("Are you sure you want to delete this prize place?")) return

    try {
      const response = await fetch(`/api/admin/prizes?id=${prizeId}`, {
        method: "DELETE",
      })

      const data = await response.json()
      if (data.success) {
        fetchPrizes(leaderboardId)
      }
    } catch (error) {
      console.error("Failed to delete prize:", error)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.push("/admin")
  }

  const getOrdinalSuffix = (place: number) => {
    const j = place % 10
    const k = place % 100
    if (j === 1 && k !== 11) return "st"
    if (j === 2 && k !== 12) return "nd"
    if (j === 3 && k !== 13) return "rd"
    return "th"
  }

  const getTotalPrizes = (leaderboardId: string) => {
    const leaderboardPrizes = prizes[leaderboardId] || []
    return leaderboardPrizes.reduce((sum, prize) => sum + prize.prize_amount, 0)
  }

  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <main className="min-h-screen pt-20 pb-12">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-black text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground mt-2">Manage leaderboards and prize distributions</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-primary/30 hover:bg-primary/10 bg-transparent"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
                <p className="mt-4 text-muted-foreground">Loading...</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {leaderboards.map((leaderboard) => {
                  const isExpanded = expandedId === leaderboard.id
                  const leaderboardPrizes = prizes[leaderboard.id] || []
                  const totalPrizes = getTotalPrizes(leaderboard.id)

                  return (
                    <Card key={leaderboard.id} className="bg-black/80 backdrop-blur-md border-2 border-primary/30">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <CardTitle className="flex items-center gap-2 text-foreground">
                              <Trophy className="h-5 w-5 text-primary" />
                              {leaderboard.platform.charAt(0).toUpperCase() + leaderboard.platform.slice(1)} Leaderboard
                            </CardTitle>
                            <CardDescription className="mt-1">
                              Total Prize Pool: ${totalPrizes.toLocaleString()} • {leaderboardPrizes.length} Places
                            </CardDescription>
                          </div>
                          <Button
                            onClick={() => setExpandedId(isExpanded ? null : leaderboard.id)}
                            variant="ghost"
                            size="sm"
                            className="hover:bg-primary/10"
                          >
                            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                          </Button>
                        </div>
                      </CardHeader>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CardContent className="space-y-4 pt-0">
                              <div className="space-y-3">
                                {leaderboardPrizes.map((prize) => (
                                  <div
                                    key={prize.id}
                                    className="flex items-center gap-3 p-3 rounded-lg bg-black/50 border border-primary/20"
                                  >
                                    <div className="flex-shrink-0 w-16 text-center">
                                      <span className="text-lg font-bold text-primary">
                                        {prize.place}
                                        {getOrdinalSuffix(prize.place)}
                                      </span>
                                    </div>

                                    {editingPrizeId === prize.id ? (
                                      <>
                                        <div className="flex-1">
                                          <Input
                                            type="number"
                                            value={editPrizeAmount}
                                            onChange={(e) => setEditPrizeAmount(e.target.value)}
                                            className="bg-black/50 border-primary/30"
                                            placeholder="Prize amount"
                                          />
                                        </div>
                                        <Button
                                          onClick={() => handleUpdatePrize(prize.id, leaderboard.id)}
                                          size="sm"
                                          className="bg-green-600 hover:bg-green-700"
                                        >
                                          <Save className="h-4 w-4" />
                                        </Button>
                                        <Button
                                          onClick={() => {
                                            setEditingPrizeId(null)
                                            setEditPrizeAmount("")
                                          }}
                                          size="sm"
                                          variant="outline"
                                          className="border-primary/30"
                                        >
                                          <X className="h-4 w-4" />
                                        </Button>
                                      </>
                                    ) : (
                                      <>
                                        <div className="flex-1 flex items-center gap-2">
                                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                                          <span className="text-xl font-bold text-foreground">
                                            {prize.prize_amount.toLocaleString()}
                                          </span>
                                        </div>
                                        <Button
                                          onClick={() => {
                                            setEditingPrizeId(prize.id)
                                            setEditPrizeAmount(prize.prize_amount.toString())
                                          }}
                                          size="sm"
                                          variant="outline"
                                          className="border-primary/30 hover:bg-primary/10"
                                        >
                                          <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                          onClick={() => handleDeletePrize(prize.id, leaderboard.id)}
                                          size="sm"
                                          variant="outline"
                                          className="border-red-500/30 hover:bg-red-500/10 text-red-500"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </>
                                    )}
                                  </div>
                                ))}
                              </div>

                              {addingPlace === leaderboard.id ? (
                                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 space-y-3">
                                  <h4 className="font-semibold text-foreground">Add New Prize Place</h4>
                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                      <Label htmlFor={`new-place-${leaderboard.id}`}>Place</Label>
                                      <Input
                                        id={`new-place-${leaderboard.id}`}
                                        type="number"
                                        value={newPlace}
                                        onChange={(e) => setNewPlace(e.target.value)}
                                        className="bg-black/50 border-primary/30"
                                        placeholder="e.g., 5"
                                        min="1"
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor={`new-amount-${leaderboard.id}`}>Prize Amount ($)</Label>
                                      <Input
                                        id={`new-amount-${leaderboard.id}`}
                                        type="number"
                                        value={newPrizeAmount}
                                        onChange={(e) => setNewPrizeAmount(e.target.value)}
                                        className="bg-black/50 border-primary/30"
                                        placeholder="e.g., 100"
                                        min="0"
                                      />
                                    </div>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button
                                      onClick={() => handleAddPrize(leaderboard.id)}
                                      className="flex-1 bg-primary hover:bg-primary/90"
                                      disabled={!newPlace || !newPrizeAmount}
                                    >
                                      <Plus className="h-4 w-4 mr-2" />
                                      Add Prize
                                    </Button>
                                    <Button
                                      onClick={() => {
                                        setAddingPlace(null)
                                        setNewPlace("")
                                        setNewPrizeAmount("")
                                      }}
                                      variant="outline"
                                      className="border-primary/30"
                                    >
                                      Cancel
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <Button
                                  onClick={() => setAddingPlace(leaderboard.id)}
                                  className="w-full bg-primary/20 hover:bg-primary/30 border border-primary/50"
                                >
                                  <Plus className="h-4 w-4 mr-2" />
                                  Add Prize Place
                                </Button>
                              )}
                            </CardContent>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>
                  )
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </>
  )
}
