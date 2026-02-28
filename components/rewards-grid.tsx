import Image from "next/image"
import { AnimateOnScroll } from "./animate-on-scroll"

const rewards = [
  {
    icon: "/images/gift.png",
    title: "Deposit Match",
    value: "100%",
    subvalue: "up to $1,000",
    description:
      "Your first deposit is matched dollar for dollar, up to $1,000. This gives you double the bankroll to start your journey with us.",
    frequency: "One-time bonus",
  },
  {
    icon: "/images/earnings.png",
    title: "Lossback",
    value: "10%",
    subvalue: "on net losses",
    description:
      "Receive 10% back on your net losses. This safety net ensures you always have a cushion when variance hits.",
    frequency: "Daily / Weekly",
  },
  {
    icon: "/images/link-alt.png",
    title: "Rakeback",
    value: "5%",
    subvalue: "on all wagers",
    description: "Earn 5% rakeback on all your wagers. The more you play, the more you earn back automatically.",
    frequency: "Continuous",
  },
  {
    icon: "/images/users-alt.png",
    title: "Leaderboard Prizes",
    value: "$250",
    subvalue: "monthly pool",
    description:
      "Compete with other players for a share of the monthly prize pool. Top 3 wagerers take home cash prizes.",
    frequency: "Monthly",
  },
]

export function RewardsGrid() {
  return (
    null
  )
}
