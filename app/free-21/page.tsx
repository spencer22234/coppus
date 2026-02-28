import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { ChevronRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FREE $21 Bonus | Onzki",
  description: "Claim your FREE $21 bonus on Stake. Deposit, wager, and contact support to receive $3 per day for 7 days.",
}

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

export default function Free21Page() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 -z-10 topo-background opacity-60" />

      <Header />

      <section className="pt-20 pb-20 md:pt-28 md:pb-28">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Title */}
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight">
              <span className="text-foreground">FREE </span>
              <span style={{ color: "#3EC1F3" }}>$21</span>
              <span className="text-foreground"> BONUS</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              Follow these simple steps to claim your free bonus on Stake.
            </p>
          </div>

          {/* Registration Image */}
          <div className="mb-10 rounded-2xl overflow-hidden" style={{ background: "rgba(17,28,38,0.9)", border: "1px solid rgba(62,193,243,0.12)" }}>
            <Image
              src="/images/stake-register.png"
              alt="Stake Registration with code ONZKI"
              width={600}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Steps */}
          <div className="space-y-4 mb-10">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex items-start gap-4 p-5 rounded-xl"
                style={{ background: "rgba(17,28,38,0.9)", border: "1px solid rgba(62,193,243,0.1)" }}
              >
                {/* Number circle */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
                  style={{ background: "linear-gradient(135deg, #3EC1F3, #2BA9E0)", color: "#0B1620" }}
                >
                  {step.number}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-base mb-1">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Reward highlight */}
          <div
            className="text-center p-6 rounded-2xl mb-10"
            style={{ background: "rgba(62,193,243,0.08)", border: "1px solid rgba(62,193,243,0.2)" }}
          >
            <p className="text-muted-foreground text-sm mb-2">Your Reward</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground">
              Receive <span style={{ color: "#3EC1F3" }}>$3 per day</span> for <span style={{ color: "#FFD54F" }}>7 days</span>
            </p>
            <p className="text-muted-foreground text-sm mt-2">Total: $21 FREE bonus credited to your account</p>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="https://stake.com/?c=onzki"
              target="_blank"
              rel="noopener noreferrer"
              className="lb-cta-btn inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-[#0B1620] text-base transition-all hover:scale-105"
            >
              Register on Stake
              <ChevronRight className="w-5 h-5" />
            </a>
            <p className="text-xs text-muted-foreground mt-4">
              Use code <span className="font-bold text-foreground">ONZKI</span> during registration
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
