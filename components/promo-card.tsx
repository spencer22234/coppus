"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Copy } from "lucide-react"
import { useState } from "react"

interface PromoCardProps {
  platform: "shock" | "packdraw" | "packrush" | "upgrader" | "csgowin"
}

export function PromoCard({ platform }: PromoCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText("COPPUS")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const config = {
    shock: {
      logo: "/images/shock-logo.png",
      name: "SHOCK.COM",
      url: "https://www.shock.com/?r=coppus",
      benefits: ["Wager Tips", "Double your first deposit up to $1,500", "Leaderboards"],
    },
    packdraw: {
      logo: "/images/image-removebg-preview-20-202026-01.png",
      name: "PACKDRAW",
      url: "http://packdraw.com/?ref=coppus",
      benefits: ["Exclusive Unboxing Rewards", "Special Case Drops", "Leaderboard Prizes"],
    },
    packrush: {
      logo: "/images/packrush-logo.png",
      name: "PACKRUSH",
      url: "https://www.packrush.com/?ref=coppus",
      benefits: ["Exclusive Unboxing Rewards", "Special Case Drops", "$1,000 Leaderboard Prizes"],
    },
    upgrader: {
      logo: "/images/upgrader-logo.png",
      name: "UPGRADER",
      url: "https://upgrader.com/r/COPPUS",
      benefits: ["Exclusive Upgrades", "Case Battles", "$1,000 Leaderboard Prizes"],
    },
    csgowin: {
      logo: "/images/image.png",
      name: "CSGOWIN",
      url: "https://csgowin.com/r/coppus",
      benefits: ["Compete for Coin Prizes", "Exclusive Bonuses", "Join the Leaderboard"],
    },
  }

  const currentConfig = config[platform]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="w-full max-w-md mx-auto"
    >
      <Card className="bg-black/90 backdrop-blur-sm border border-primary/40 p-4 md:p-6 lg:p-8 space-y-4 md:space-y-5 lg:space-y-6 shadow-lg shadow-primary/10">
        {/* Header */}
        <div className="text-center space-y-2 md:space-y-3">
          <h3 className="text-2xl md:text-3xl font-black text-primary">BONUSES</h3>
          <p className="text-xs md:text-sm lg:text-base font-bold text-foreground/80 uppercase tracking-wide">
            USE MY CODES FOR INSTANT BONUSES!
          </p>
          <div className="flex items-center justify-center gap-2 md:gap-3 py-2 md:py-3 border-y border-primary/30">
            <img
              src={currentConfig.logo || "/placeholder.svg"}
              alt={currentConfig.name}
              className="h-6 w-6 md:h-8 md:w-8 object-contain"
            />
            <span className="text-lg md:text-xl font-bold text-primary">{currentConfig.name}</span>
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-2 md:space-y-3">
          {currentConfig.benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-primary/10 rounded-lg border border-primary/20"
            >
              <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Check className="h-3 w-3 md:h-4 md:w-4 text-primary" />
              </div>
              <span className="text-foreground font-semibold text-xs md:text-sm">{benefit}</span>
            </div>
          ))}
        </div>

        {/* Code Section */}
        <div className="space-y-2 md:space-y-3">
          <p className="text-center text-xs md:text-sm font-bold text-primary uppercase tracking-wide">Code</p>
          <button
            onClick={handleCopy}
            className="w-full p-3 md:p-4 bg-black/50 border-2 border-dashed border-primary/50 rounded-lg hover:border-primary transition-all group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center justify-center gap-2">
              <span className="text-xl md:text-2xl font-black text-foreground tracking-wider">COPPUS</span>
              {copied ? (
                <Check className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
              ) : (
                <Copy className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
          </button>
        </div>

        {/* CTA Button */}
        <Button
          asChild
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-black font-black text-base md:text-lg py-5 md:py-6 shadow-md hover:shadow-lg transition-all rounded-lg"
        >
          <a href={currentConfig.url} target="_blank" rel="noopener noreferrer">
            CLAIM BONUS
          </a>
        </Button>

        {/* Subtitle */}
        <p className="text-center text-[10px] md:text-xs text-muted-foreground uppercase tracking-wide">
          Use my codes for instant bonuses!
        </p>
      </Card>
    </motion.div>
  )
}
