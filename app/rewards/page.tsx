"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MouseGlow } from "@/components/mouse-glow"
import { TypoBackground } from "@/components/typo-background"
import { ExternalLink, Check, Copy } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

const steps = [
  {
    number: 1,
    title: "Register on Stake",
    description: "Create your Stake account using referral code ONZKI.",
  },
  {
    number: 2,
    title: "Deposit $21 or more",
    description: "Make your first deposit of at least $21.",
  },
  {
    number: 3,
    title: "Wager the deposit 1x",
    description: "Play any games and wager your deposit amount once.",
  },
  {
    number: 4,
    title: "Contact Stake Support",
    description: "Open Stake live chat and request your ONZKI referral bonus.",
  },
]

export default function RewardsPage() {
  const [mounted, setMounted] = useState(false)
  const [codeCopied, setCodeCopied] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const stakeLink = "https://stake.com/?c=onzki"

  const copyCode = () => {
    navigator.clipboard.writeText("onzki")
    setCodeCopied(true)
    setTimeout(() => setCodeCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background overflow-hidden relative">
      <TypoBackground />
      <MouseGlow />
      <Header />

      {/* Hero */}
      <section className="relative pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-3 leading-[0.95] tracking-tight"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.5s ease-out 0.1s, transform 0.5s ease-out 0.1s",
              }}
            >
              Claim Your <span className="hero-free-3d relative inline-block">FREE<span className="free-underline" /></span> <span className="hero-amount-3d">$21</span>
            </h1>

            <p
              className="text-sm md:text-base text-muted-foreground mb-6 max-w-md mx-auto leading-relaxed"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.5s ease-out 0.2s, transform 0.5s ease-out 0.2s",
              }}
            >
              Register on Stake, deposit & wager, then contact support to claim your bonus.
            </p>

            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.5s ease-out 0.3s, transform 0.5s ease-out 0.3s",
              }}
            >
              <a
                href={stakeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rewards-cta-btn inline-flex items-center gap-2 text-base md:text-lg px-8 md:px-10 py-3 md:py-4 font-bold"
              >
                Register on Stake
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#3EC1F3]/40 bg-card/60 text-sm font-medium text-foreground/90 hover:border-[#3EC1F3]/70 hover:bg-card transition-colors"
              >
                <span className="text-muted-foreground">Code:</span>
                <span className="font-bold tracking-wider text-[#3EC1F3]">onzki</span>
                {codeCopied ? (
                  <Check className="w-3.5 h-3.5 text-green-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative pb-20 md:pb-28">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

            {/* Left Column - Steps */}
            <div
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.5s ease-out 0.4s, transform 0.5s ease-out 0.4s",
              }}
            >
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 tracking-tight">
                How It Works
              </h2>

              <div className="space-y-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 items-start p-4 rounded-xl bg-card/50 border border-border/50"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#3EC1F3]/15 border border-[#3EC1F3]/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#3EC1F3] font-bold text-sm">{step.number}</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground leading-tight mb-1">{step.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reward Info */}
              <div className="mt-6 p-4 rounded-xl bg-[#3EC1F3]/10 border border-[#3EC1F3]/20">
                <p className="text-sm text-foreground font-medium mb-1">Your Reward</p>
                <p className="text-2xl font-black text-[#3EC1F3]">$3 per day for 7 days</p>
                <p className="text-xs text-muted-foreground mt-1">Total: $21 credited to your Stake account</p>
              </div>
            </div>

            {/* Right Column - Registration Screenshot */}
            <div
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.5s ease-out 0.5s, transform 0.5s ease-out 0.5s",
              }}
            >
              <div className="rounded-xl overflow-hidden border border-border/50 bg-card/30">
                <div className="px-4 py-3 border-b border-border/30 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#3EC1F3]/60" />
                  <span className="text-xs font-medium text-muted-foreground">Stake Registration - Enter code "onzki"</span>
                </div>
                <div className="p-3">
                  <Image
                    src="/images/stake-register.png"
                    alt="Stake registration form showing where to enter the referral code onzki"
                    width={600}
                    height={800}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
