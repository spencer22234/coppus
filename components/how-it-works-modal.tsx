"use client"

import { X, Check } from "lucide-react"
import { useEffect } from "react"

interface HowItWorksModalProps {
  isOpen: boolean
  onClose: () => void
}

const steps = [
  { number: 1, text: "Register on Stake using code ONZKI" },
  { number: 2, text: "Deposit & wager at least $21" },
  { number: 3, text: "Contact Stake Support to claim your bonus" },
  { number: 4, text: "Receive your FREE $21" },
]

export function HowItWorksModal({ isOpen, onClose }: HowItWorksModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-md bg-card border border-accent-blue/30 rounded-2xl shadow-2xl how-it-works-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Blue glow accent */}
        <div className="absolute -inset-1 bg-accent-blue/20 rounded-2xl blur-xl pointer-events-none" />

        <div className="relative bg-card rounded-2xl p-6 border border-accent-blue/20">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>

          {/* Title */}
          <h3 className="text-xl font-bold text-foreground mb-6 pr-8">
            How to Claim Your FREE $21
          </h3>

          {/* Steps */}
          <div className="space-y-4 mb-6">
            {steps.map((step) => (
              <div key={step.number} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-accent-blue/20 border border-accent-blue/40 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-blue font-bold text-sm">{step.number}</span>
                </div>
                <span className="text-foreground/90">{step.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="https://stake.com/?c=onzki"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-claim w-full text-center py-3 font-semibold block"
          >
            Claim Your FREE $21
          </a>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground/70 text-center mt-4">
            Contact Stake Support after wagering to claim · 18+ only
          </p>
        </div>
      </div>
    </div>
  )
}
