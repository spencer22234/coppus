"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Eye,
  Check,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

interface PromoCard {
  id: string
  logoUrl: string
  mainTitle: string
  subtext: string
  codeText: string
  cornerTag: string
  cornerTagColor: string
  buttonText: string
  buttonLink: string
  showBorder: boolean
  showTerms: boolean
  termsContent: string[]
  features: string[]
  popupInfo?: string
  extraInfo?: string
}

interface LeaderboardSettings {
  totalPrize: number
  prizes: Record<number, number>
  timerEndDate: string
  title: string
  subtitle: string
}

const colorOptions = [
  { value: "blue", label: "Blue", class: "bg-accent-blue" },
  { value: "green", label: "Green", class: "bg-emerald-500" },
  { value: "red", label: "Red", class: "bg-red-500" },
  { value: "orange", label: "Orange", class: "bg-orange-500" },
  { value: "purple", label: "Purple", class: "bg-purple-500" },
]

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"promo" | "leaderboard">("promo")
  const [promoCards, setPromoCards] = useState<PromoCard[]>([])
  const [editingCard, setEditingCard] = useState<PromoCard | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [previewCard, setPreviewCard] = useState<PromoCard | null>(null)
  const [lbSettings, setLbSettings] = useState<LeaderboardSettings | null>(null)
  const [editingLb, setEditingLb] = useState(false)
  const router = useRouter()

  // Check auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/check-auth")
        const data = await res.json()
        if (!data.authenticated) {
          router.push("/admin")
          return
        }
        setIsAuthenticated(true)
        fetchPromoCards()
        fetchLbSettings()
      } catch {
        router.push("/admin")
      } finally {
        setIsLoading(false)
      }
    }
    checkAuth()
  }, [router])

  const fetchPromoCards = async () => {
    try {
      const res = await fetch("/api/admin/promo-cards")
      const data = await res.json()
      setPromoCards(data.cards || [])
    } catch {
      console.error("Failed to fetch promo cards")
    }
  }

  const fetchLbSettings = async () => {
    try {
      const res = await fetch("/api/admin/leaderboard-settings")
      const data = await res.json()
      setLbSettings(data.settings || null)
    } catch {
      console.error("Failed to fetch leaderboard settings")
    }
  }

  const saveLbSettings = async (settings: LeaderboardSettings) => {
    try {
      const res = await fetch("/api/admin/leaderboard-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })
      if (res.ok) {
        setLbSettings(settings)
        setEditingLb(false)
      }
    } catch {
      console.error("Failed to save leaderboard settings")
    }
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.push("/admin")
  }

  const handleSaveCard = async (card: PromoCard) => {
    try {
      const isNew = !promoCards.find((c) => c.id === card.id)
      const method = isNew ? "POST" : "PUT"
      
      const res = await fetch("/api/admin/promo-cards", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(card),
      })

      if (res.ok) {
        fetchPromoCards()
        setEditingCard(null)
      }
    } catch {
      console.error("Failed to save card")
    }
  }

  const handleDeleteCard = async (id: string) => {
    if (!confirm("Are you sure you want to delete this promo card?")) return

    try {
      await fetch(`/api/admin/promo-cards?id=${id}`, { method: "DELETE" })
      fetchPromoCards()
    } catch {
      console.error("Failed to delete card")
    }
  }

  const handleAddNew = () => {
    const newCard: PromoCard = {
      id: "new-" + Date.now(),
      logoUrl: "/images/stake-logo.png",
      mainTitle: "New Offer",
      subtext: "Description here",
      codeText: "CODE",
      cornerTag: "NEW",
      cornerTagColor: "blue",
      buttonText: "CLAIM NOW",
      buttonLink: "https://example.com",
      showBorder: true,
      showTerms: true,
      termsContent: ["Term 1", "Term 2"],
      features: ["Feature 1", "Feature 2"],
    }
    setEditingCard(newCard)
  }

  const handlePreview = (card: PromoCard) => {
    setPreviewCard(card)
    setShowPreview(true)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Admin Panel</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="flex items-center gap-2 bg-transparent"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border pb-4">
          <button
            onClick={() => setActiveTab("promo")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === "promo" ? "bg-[#3EC1F3] text-[#0B1620]" : "text-muted-foreground hover:text-foreground"}`}
          >
            Promo Cards
          </button>
          <button
            onClick={() => setActiveTab("leaderboard")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === "leaderboard" ? "bg-[#3EC1F3] text-[#0B1620]" : "text-muted-foreground hover:text-foreground"}`}
          >
            Leaderboard Settings
          </button>
        </div>

        {/* Promo Cards Tab */}
        {activeTab === "promo" && (
          <>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Exclusive Benefits</h2>
            <p className="text-muted-foreground">Manage promo cards displayed on the homepage</p>
          </div>
          <button
            onClick={handleAddNew}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold"
            style={{
              background: "linear-gradient(180deg, #3EC1F3 0%, #2BA9E0 100%)",
              color: "#0B1620",
              boxShadow: "0 3px 0 0 #1E8AB8"
            }}
          >
            <Plus className="w-4 h-4" />
            Add New Card
          </button>
        </div>

        {/* Promo Cards List */}
        <div className="space-y-4">
          {promoCards.map((card) => (
            <div
              key={card.id}
              className="bg-card border border-border rounded-xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                    <Image
                      src={card.logoUrl || "/placeholder.svg"}
                      alt=""
                      width={64}
                      height={64}
                      className="w-full h-full object-contain invert"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded text-white ${
                          colorOptions.find((c) => c.value === card.cornerTagColor)?.class || "bg-accent-blue"
                        }`}
                      >
                        {card.cornerTag}
                      </span>
                    </div>
                    <h3 className="font-bold text-foreground">{card.mainTitle}</h3>
                    <p className="text-sm text-muted-foreground">{card.subtext}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreview(card)}
                    className="flex items-center gap-1"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingCard(card)}
                    className="flex items-center gap-1"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteCard(card.id)}
                    className="flex items-center gap-1 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {promoCards.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No promo cards yet. Click "Add New Card" to create one.
            </div>
          )}
        </div>
          </>
        )}

        {/* Leaderboard Settings Tab */}
        {activeTab === "leaderboard" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Leaderboard Settings</h2>
                <p className="text-muted-foreground">Configure prize distribution and timer</p>
              </div>
              {!editingLb && lbSettings && (
                <button
                  onClick={() => setEditingLb(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold"
                  style={{
                    background: "linear-gradient(180deg, #3EC1F3 0%, #2BA9E0 100%)",
                    color: "#0B1620",
                    boxShadow: "0 3px 0 0 #1E8AB8"
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Settings
                </button>
              )}
            </div>

            {!lbSettings ? (
              <div className="text-center py-12 text-muted-foreground">Loading settings...</div>
            ) : editingLb ? (
              <LeaderboardSettingsEditor
                settings={lbSettings}
                onSave={saveLbSettings}
                onCancel={() => setEditingLb(false)}
              />
            ) : (
              <div className="bg-card border border-border rounded-xl p-6 space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Total Prize</p>
                    <p className="text-xl font-bold text-[#FFD54F]">${lbSettings.totalPrize.toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Title</p>
                    <p className="text-lg font-bold text-foreground">{lbSettings.title}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <p className="text-xs text-muted-foreground mb-1">Timer End Date</p>
                    <p className="text-sm font-medium text-foreground">{new Date(lbSettings.timerEndDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Prize Distribution (Top 10)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {Object.entries(lbSettings.prizes).map(([rank, prize]) => (
                      <div key={rank} className="p-3 rounded-lg bg-muted text-center">
                        <p className="text-xs text-muted-foreground">#{rank}</p>
                        <p className="font-bold text-foreground">${prize}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {editingCard && (
        <EditCardModal
          card={editingCard}
          onSave={handleSaveCard}
          onClose={() => setEditingCard(null)}
          onPreview={() => handlePreview(editingCard)}
        />
      )}

      {/* Preview Modal */}
      {showPreview && previewCard && (
        <PreviewModal card={previewCard} onClose={() => setShowPreview(false)} />
      )}
    </div>
  )
}

// Edit Card Modal Component
function EditCardModal({
  card,
  onSave,
  onClose,
  onPreview,
}: {
  card: PromoCard
  onSave: (card: PromoCard) => void
  onClose: () => void
  onPreview: () => void
}) {
  const [formData, setFormData] = useState<PromoCard>(card)
  const [termsText, setTermsText] = useState(card.termsContent.join("\n"))
  const [featuresText, setFeaturesText] = useState(card.features.join("\n"))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formData,
      termsContent: termsText.split("\n").filter((t) => t.trim()),
      features: featuresText.split("\n").filter((f) => f.trim()),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">
            {card.id.startsWith("new-") ? "Add New Card" : "Edit Card"}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Logo URL */}
          <div className="space-y-2">
            <Label>Logo URL</Label>
            <div className="flex gap-2">
              <Input
                value={formData.logoUrl}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                placeholder="/images/logo.png"
                className="bg-input"
              />
              <div className="w-12 h-10 bg-muted rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                <Image
                  src={formData.logoUrl || "/placeholder.svg"}
                  alt=""
                  width={40}
                  height={40}
                  className="w-full h-full object-contain invert"
                />
              </div>
            </div>
          </div>

          {/* Main Title */}
          <div className="space-y-2">
            <Label>Main Title</Label>
            <Input
              value={formData.mainTitle}
              onChange={(e) => setFormData({ ...formData, mainTitle: e.target.value })}
              placeholder="FREE $21 USD Bonus"
              className="bg-input"
            />
          </div>

          {/* Subtext */}
          <div className="space-y-2">
            <Label>Subtext</Label>
            <Input
              value={formData.subtext}
              onChange={(e) => setFormData({ ...formData, subtext: e.target.value })}
              placeholder="Deposit $21 and get $21 FREE instantly"
              className="bg-input"
            />
          </div>

          {/* Code Text */}
          <div className="space-y-2">
            <Label>Promo Code</Label>
            <Input
              value={formData.codeText}
              onChange={(e) => setFormData({ ...formData, codeText: e.target.value })}
              placeholder="ONZKI"
              className="bg-input"
            />
          </div>

          {/* Corner Tag */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Corner Tag Text</Label>
              <Input
                value={formData.cornerTag}
                onChange={(e) => setFormData({ ...formData, cornerTag: e.target.value })}
                placeholder="BEST OFFER"
                className="bg-input"
              />
            </div>
            <div className="space-y-2">
              <Label>Corner Tag Color</Label>
              <div className="flex gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, cornerTagColor: color.value })}
                    className={`w-8 h-8 rounded-lg ${color.class} ${
                      formData.cornerTagColor === color.value
                        ? "ring-2 ring-white ring-offset-2 ring-offset-background"
                        : ""
                    }`}
                    title={color.label}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={formData.buttonText}
                onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
                placeholder="CLAIM NOW"
                className="bg-input"
              />
            </div>
            <div className="space-y-2">
              <Label>Button Link (URL)</Label>
              <Input
                value={formData.buttonLink}
                onChange={(e) => setFormData({ ...formData, buttonLink: e.target.value })}
                placeholder="https://example.com/ref"
                className="bg-input"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <Switch
                checked={formData.showBorder}
                onCheckedChange={(checked) => setFormData({ ...formData, showBorder: checked })}
              />
              <Label>Show Border</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={formData.showTerms}
                onCheckedChange={(checked) => setFormData({ ...formData, showTerms: checked })}
              />
              <Label>Show Terms Button</Label>
            </div>
          </div>

          {/* Terms Content */}
          {formData.showTerms && (
            <div className="space-y-2">
              <Label>Terms Content (one per line)</Label>
              <Textarea
                value={termsText}
                onChange={(e) => setTermsText(e.target.value)}
                placeholder="New Accounts only&#10;Must apply code..."
                rows={4}
                className="bg-input"
              />
            </div>
          )}

          {/* Features */}
          <div className="space-y-2">
            <Label>Features (one per line)</Label>
            <Textarea
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder="Fast payouts&#10;Trusted platform"
              rows={3}
              className="bg-input"
            />
          </div>

          {/* Extra Info (shown on card) */}
          <div className="space-y-2">
            <Label>Extra Info (shown on card)</Label>
            <Input
              value={formData.extraInfo || ""}
              onChange={(e) => setFormData({ ...formData, extraInfo: e.target.value })}
              placeholder="e.g. Limited time offer!"
              className="bg-input"
            />
          </div>

          {/* Popup Info (shown on click) */}
          <div className="space-y-2">
            <Label>Popup Info (shown when user clicks info icon)</Label>
            <Textarea
              value={formData.popupInfo || ""}
              onChange={(e) => setFormData({ ...formData, popupInfo: e.target.value })}
              placeholder="Additional details shown in popup..."
              rows={3}
              className="bg-input"
            />
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onPreview}
              className="flex items-center gap-2 bg-transparent"
            >
              <Eye className="w-4 h-4" />
              Preview
            </Button>
            <div className="flex-1" />
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold"
              style={{
                background: "linear-gradient(180deg, #3EC1F3 0%, #2BA9E0 100%)",
                color: "#0B1620",
                boxShadow: "0 3px 0 0 #1E8AB8"
              }}
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Leaderboard Settings Editor Component
function LeaderboardSettingsEditor({
  settings,
  onSave,
  onCancel,
}: {
  settings: LeaderboardSettings
  onSave: (settings: LeaderboardSettings) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState(settings)
  const [prizesText, setPrizesText] = useState(
    Object.entries(settings.prizes)
      .map(([rank, prize]) => `${rank}:${prize}`)
      .join("\n")
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Parse prizes from text
    const prizes: Record<number, number> = {}
    prizesText.split("\n").forEach((line) => {
      const [rank, prize] = line.split(":").map((s) => parseInt(s.trim()))
      if (!isNaN(rank) && !isNaN(prize)) {
        prizes[rank] = prize
      }
    })
    onSave({ ...formData, prizes })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Total Prize Amount ($)</Label>
          <Input
            type="number"
            value={formData.totalPrize}
            onChange={(e) => setFormData({ ...formData, totalPrize: parseInt(e.target.value) || 0 })}
            className="bg-input"
          />
        </div>
        <div className="space-y-2">
          <Label>Display Title</Label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="$2,000"
            className="bg-input"
          />
        </div>
        <div className="space-y-2">
          <Label>Subtitle</Label>
          <Input
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            placeholder="Monthly Leaderboard"
            className="bg-input"
          />
        </div>
        <div className="space-y-2">
          <Label>Timer End Date</Label>
          <Input
            type="datetime-local"
            value={formData.timerEndDate.slice(0, 16)}
            onChange={(e) => setFormData({ ...formData, timerEndDate: e.target.value + ":59" })}
            className="bg-input"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Prize Distribution (format: rank:prize, one per line)</Label>
        <Textarea
          value={prizesText}
          onChange={(e) => setPrizesText(e.target.value)}
          placeholder="1:1000&#10;2:350&#10;3:200"
          rows={10}
          className="bg-input font-mono text-sm"
        />
        <p className="text-xs text-muted-foreground">Example: 1:1000 means 1st place gets $1,000</p>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <div className="flex-1" />
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg font-medium border border-border text-muted-foreground hover:text-foreground"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold"
          style={{
            background: "linear-gradient(180deg, #3EC1F3 0%, #2BA9E0 100%)",
            color: "#0B1620",
            boxShadow: "0 3px 0 0 #1E8AB8"
          }}
        >
          <Save className="w-4 h-4" />
          Save Settings
        </button>
      </div>
    </form>
  )
}

// Preview Modal Component
function PreviewModal({ card, onClose }: { card: PromoCard; onClose: () => void }) {
  const [showTerms, setShowTerms] = useState(false)

  const tagColorClass =
    {
      blue: "bg-accent-blue",
      green: "bg-emerald-500",
      red: "bg-red-500",
      orange: "bg-orange-500",
      purple: "bg-purple-500",
    }[card.cornerTagColor] || "bg-accent-blue"

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Live Preview</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Preview Card - Matches Features component style */}
        <div
          className={`casino-card relative overflow-hidden rounded-2xl p-6 md:p-8 ${
            card.showBorder ? "casino-card-glow" : ""
          }`}
        >
          {/* Corner Tag */}
          <div className="absolute -top-0 -left-0 z-10">
            <div
              className={`${tagColorClass} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-br-lg rounded-tl-2xl`}
            >
              {card.cornerTag}
            </div>
          </div>

          {/* Shimmer effect */}
          <div className="absolute inset-0 shimmer-effect pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent-blue/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
            {/* Logo */}
            <div className="flex flex-col items-center lg:items-start gap-3 flex-shrink-0">
              <span className="inline-block px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/30 text-xs font-semibold text-accent-blue uppercase tracking-wider">
                Exclusive Offer
              </span>
              <div className="w-32 md:w-40">
                <Image
                  src={card.logoUrl || "/placeholder.svg"}
                  alt=""
                  width={160}
                  height={60}
                  className="w-full h-auto invert brightness-0 invert"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                {card.mainTitle}
              </h3>
              <p className="text-muted-foreground mb-3">{card.subtext}</p>
              <p className="text-xs text-muted-foreground/70 mb-4">
                Use code <span className="text-accent-blue font-semibold">{card.codeText}</span> at
                signup
              </p>

              {/* Features */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm">
                {card.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-muted-foreground">
                    <Check className="w-4 h-4 text-accent-blue" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col items-center gap-3 flex-shrink-0">
              <a
                href={card.buttonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-claim text-base px-8 py-3 h-auto font-semibold whitespace-nowrap"
              >
                {card.buttonText}
              </a>
              {card.showTerms && (
                <button
                  onClick={() => setShowTerms(true)}
                  className="text-xs text-muted-foreground hover:text-accent-blue transition-colors underline underline-offset-2"
                >
                  View terms
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Terms Modal */}
        {showTerms && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowTerms(false)}
          >
            <div
              className="relative w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowTerms(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-xl font-bold text-foreground mb-4">Terms & Conditions</h3>
              <ul className="space-y-3">
                {card.termsContent.map((term, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-accent-blue" />
                    </div>
                    <span className="text-muted-foreground">{term}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setShowTerms(false)}
                className="w-full mt-6 py-2.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
