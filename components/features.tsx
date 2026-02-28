"use client"

import { AnimateOnScroll } from "./animate-on-scroll"
import { Check, X } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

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
}

const colorClasses: Record<string, string> = {
  blue: "bg-accent-blue",
  green: "bg-emerald-500",
  red: "bg-red-500",
  orange: "bg-orange-500",
  purple: "bg-purple-500",
}

export function Features() {
  const [promoCards, setPromoCards] = useState<PromoCard[]>([])
  const [showTermsFor, setShowTermsFor] = useState<string | null>(null)

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch("/api/admin/promo-cards")
        const data = await res.json()
        setPromoCards(data.cards || [])
      } catch {
        // Use fallback if API fails
        setPromoCards([])
      }
    }
    fetchCards()
  }, [])

  const activeTermsCard = promoCards.find((c) => c.id === showTermsFor)

  return (
    <section className="pt-12 pb-28 md:pt-16 md:pb-36 relative">
      <div className="container mx-auto px-4 relative">
        <AnimateOnScroll className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-tight">
            Exclusive <span className="casino-text-3d relative inline-block">CASINO<span className="casino-underline" /></span> Rewards
          </h2>
          <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
            Join our affiliate program and unlock premium rewards.
          </p>
        </AnimateOnScroll>

        {/* Promo Cards */}
        <div className="max-w-4xl mx-auto space-y-4">
          {promoCards.map((card, index) => (
            <AnimateOnScroll key={card.id} direction="up">
              <div className={`promo-card-v2 group relative overflow-hidden rounded-xl p-4 md:p-5 cursor-pointer ${card.showBorder ? "promo-card-v2-featured" : ""}`}>
                {/* Corner Tag */}
                {card.cornerTag && (
                  <div className="absolute top-0 left-12 z-10">
                    <div className={`${colorClasses[card.cornerTagColor] || "bg-accent-blue"} text-white text-[9px] font-bold uppercase tracking-wide px-3 py-1 rounded-b-lg`}>
                      {card.cornerTag}
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-5">
                  {/* Number Badge - minimal flat style */}
                  <div className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full border border-accent-blue/50 flex-shrink-0">
                    <span className="text-white font-semibold text-xs">{index + 1}</span>
                  </div>
                  
                  {/* Logo */}
                  <div className="flex-shrink-0 w-20 md:w-24">
                    <Image
                      src={card.logoUrl || "/placeholder.svg"}
                      alt=""
                      width={96}
                      height={36}
                      className="w-full h-auto invert brightness-0 invert"
                    />
                  </div>

                  {/* Center Content - Title & Subtext */}
                  <div className="flex-1 text-center lg:text-left min-w-0">
                    <h3 className="text-base md:text-lg font-bold text-foreground mb-1 leading-tight">
                      {card.mainTitle}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {card.subtext}
                    </p>
                    {card.codeText && (
                      <p className="text-xs text-muted-foreground/80 mt-1">
                        Use code <span className="text-accent-blue font-semibold">{card.codeText}</span>
                      </p>
                    )}
                  </div>

                  {/* Feature checkmarks - vertical column */}
                  <div className="hidden lg:flex flex-col gap-1 text-sm flex-shrink-0">
                    {card.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-muted-foreground/90">
                        <Check className="w-3.5 h-3.5 text-accent-blue flex-shrink-0" />
                        <span className="w-2 h-px bg-accent-blue/40 mx-1.5 flex-shrink-0" />
                        <span className="whitespace-nowrap text-xs">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col items-center gap-2 flex-shrink-0">
                    <a
                      href={card.buttonLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-claim text-sm px-5 py-2 h-auto font-semibold whitespace-nowrap transition-transform duration-200 group-hover:scale-105"
                    >
                      {card.buttonText}
                    </a>
                    {card.showTerms && (
                      <button 
                        onClick={() => setShowTermsFor(card.id)}
                        className="text-xs text-muted-foreground/70 hover:text-accent-blue transition-colors"
                      >
                        View terms
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {/* Terms Modal */}
      {activeTermsCard && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={() => setShowTermsFor(null)}
        >
          <div 
            className="relative w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setShowTermsFor(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>

            {/* Modal content */}
            <h3 className="text-xl font-bold text-foreground mb-4">Terms & Conditions</h3>
            <ul className="space-y-3">
              {activeTermsCard.termsContent.map((term, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent-blue" />
                  </div>
                  <span className="text-muted-foreground">{term}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setShowTermsFor(null)}
              className="w-full mt-6 py-2.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
