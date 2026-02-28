import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { AnimateOnScroll } from "./animate-on-scroll"

const steps = [
  {
    number: "01",
    icon: "/images/link-alt.png",
    title: "Sign Up",
    description:
      "Create your account on the platform using our exclusive affiliate link. Registration takes less than 2 minutes.",
  },
  {
    number: "02",
    icon: "/images/rules-alt.png",
    title: "Use Affiliate Code",
    description:
      "Enter code ONZKI during registration or in your account settings. This unlocks all exclusive benefits.",
  },
  {
    number: "03",
    icon: "/images/gift.png",
    title: "Make First Deposit",
    description:
      "Deposit funds to receive your 100% deposit match bonus up to $1,000. Your bankroll is instantly doubled.",
  },
  {
    number: "04",
    icon: "/images/earnings.png",
    title: "Start Earning",
    description:
      "Play your favorite games and automatically earn 5% rakeback plus 10% lossback. Track your progress on the leaderboard.",
  },
]

export function InstructionsSteps() {
  return (
    <div className="w-full">
      <div className="space-y-3 sm:space-y-5">
        {steps.map((step, index) => (
          <AnimateOnScroll key={index} delay={index * 100}>
            <div className="card-float group flex gap-3 sm:gap-4 md:gap-6 p-4 sm:p-5 md:p-6">
              <div className="shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary/25 to-primary/5 flex items-center justify-center group-hover:from-primary/35 group-hover:to-primary/10 transition-all duration-300 group-hover:shadow-[0_0_20px_-5px_oklch(0.55_0.2_260_/_0.5)]">
                  <Image
                    src={step.icon || "/placeholder.svg"}
                    alt={step.title}
                    width={28}
                    height={28}
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 invert opacity-90"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                  <span className="text-xs sm:text-sm font-mono font-bold stat-highlight">{step.number}</span>
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground">{step.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm md:text-base">
                  {step.description}
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        ))}
      </div>

      <AnimateOnScroll delay={450} className="mt-8 sm:mt-10 md:mt-14 text-center">
        <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
          Ready to get started? Use code{" "}
          <span className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-md bg-primary/15 border border-primary/30 text-primary font-bold tracking-wider text-xs sm:text-sm">
            ONZKI
          </span>{" "}
          at signup.
        </p>
        <a href="https://stake.com/?c=onzki" target="_blank" rel="noopener noreferrer">
          <Button
            size="default"
            className="btn-3d-primary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5 h-auto group"
          >
            Join Now
            <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </a>
      </AnimateOnScroll>
    </div>
  )
}
