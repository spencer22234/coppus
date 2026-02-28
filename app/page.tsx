import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LeaderboardPromo } from "@/components/leaderboard-promo"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { MouseGlow } from "@/components/mouse-glow"
import { TypoBackground } from "@/components/typo-background"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-hidden relative">
      <TypoBackground />
      <MouseGlow />
      <Header />
      <Hero />
      <Features />
      <LeaderboardPromo />
      <CTA />
      <Footer />
    </main>
  )
}
