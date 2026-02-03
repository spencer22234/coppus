"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, DollarSign, Users, AlertCircle, CheckCircle2, ExternalLink, Gamepad2 } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"

export default function InstructionsPage() {
  const [activePlatform, setActivePlatform] = useState("shock")

  const platformName = activePlatform === "shock" ? "Shock.com" : activePlatform === "packdraw" ? "Packdraw.com" : activePlatform === "packrush" ? "Packrush.com" : "Upgrader.com"

  const steps = [
    {
      icon: Users,
      title: "Create Your Account",
      description: `Sign up on ${platformName} to get started. It's quick, easy, and free to join the platform.`,
      details: [
        `Visit ${platformName.toLowerCase()}`,
        "Click 'Sign Up'",
        "Complete registration",
        "Verify your email",
      ],
    },
    {
      icon: DollarSign,
      title: "Add Funds",
      description: `Deposit funds into your ${platformName} account to start wagering.`,
      details: ["Go to your wallet", "Choose payment method", "Add desired amount", "Confirm transaction"],
    },
    {
      icon: Gamepad2,
      title: "Use Code COPPUS",
      description: `When wagering on ${platformName}, make sure to use the code COPPUS to be counted on the leaderboard.`,
      details: [
        "Watch Coppus live on Kick",
        `Play on ${platformName}`,
        "Enter code: COPPUS",
        "Place your wagers",
      ],
    },
    {
      icon: Trophy,
      title: "Climb the Leaderboard",
      description: `The more you wager, the higher you climb. Top ${activePlatform === "shock" ? "10" : "7"} positions win cash prizes!`,
      details: ["Track your position", "Wager more", "Compete with others", "Win prizes!"],
    },
  ]

  const platform = platformName
  const platformUrl = activePlatform === "shock" ? "https://www.shock.com/?r=coppus" : activePlatform === "packdraw" ? "https://packdraw.com/?r=coppus" : activePlatform === "packrush" ? "https://www.packrush.com/?ref=coppus" : "https://upgrader.com/r/COPPUS"
  const prizePool = activePlatform === "shock" ? "$2,000" : "$1,000"
  const endDate = activePlatform === "shock" ? "February 19, 2026" : activePlatform === "packdraw" ? "February 12, 2026" : activePlatform === "packrush" ? "February 23, 2026" : "March 1, 2026"
  const instructionImage = activePlatform === "shock" ? "/images/image.png" : activePlatform === "packdraw" ? "/images/packdraw.png" : activePlatform === "packrush" ? "/images/packrush-logo.png" : "/images/upgrader-logo.png"

  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <main className="relative z-0 min-h-screen pt-20">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 md:space-y-12"
          >
            <div className="text-center space-y-3 md:space-y-4">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-balance leading-tight">
                <span className="text-foreground/90">How to</span>
                <br />
                <span className="text-primary">Compete & Win</span>
              </h1>
              <p className="text-base md:text-xl text-muted-foreground/80 max-w-2xl mx-auto text-pretty leading-relaxed px-4">
                Follow these simple steps to join the {prizePool} {platform} leaderboard and compete for massive prizes.
              </p>
            </div>

            <Tabs value={activePlatform} onValueChange={setActivePlatform} className="w-full max-w-4xl mx-auto">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-6">
                <TabsTrigger value="shock" className="text-sm md:text-base">
                  Shock
                </TabsTrigger>
                <TabsTrigger value="packdraw" className="text-sm md:text-base">
                  Packdraw
                </TabsTrigger>
                <TabsTrigger value="packrush" className="text-sm md:text-base">
                  Packrush
                </TabsTrigger>
                <TabsTrigger value="upgrader" className="text-sm md:text-base">
                  Upgrader
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activePlatform}>
                {/* Registration Guide */}
                <div className="max-w-4xl mx-auto">
                  <Card className="bg-card/40 backdrop-blur-sm border-primary/20 p-4 md:p-6 overflow-hidden">
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <h2 className="text-xl md:text-2xl font-black text-foreground/90">Registration Guide</h2>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground bg-transparent w-full sm:w-auto"
                          asChild
                        >
                          <a href={platformUrl} target="_blank" rel="noopener noreferrer">
                            Visit {platform}
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                      <p className="text-sm md:text-base text-muted-foreground/80">
                        Make sure to enter <span className="text-primary font-bold">coppus</span> in the referral code
                        field when registering!
                      </p>
                      <div className="relative rounded-lg overflow-hidden border border-primary/30">
                        <img
                          src={instructionImage || "/placeholder.svg"}
                          alt={`${platform} Registration Instructions`}
                          className="w-full h-auto"
                        />
                      </div>
                    </div>
                  </Card>
                </div>

                {/* ... existing steps sections with dynamic content ... */}
                <div className="max-w-4xl mx-auto space-y-4 md:space-y-6 mt-8">
                  <h2 className="text-2xl md:text-3xl font-black text-foreground/90 text-center mb-6 md:mb-8">
                    Getting Started
                  </h2>
                  {steps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card className="bg-card/40 backdrop-blur-sm border-primary/20 p-4 md:p-6 hover:border-primary/30 transition-colors">
                        <div className="flex gap-4 md:gap-6">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                              <step.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                            </div>
                          </div>
                          <div className="flex-1 space-y-2 md:space-y-3">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                              <Badge variant="outline" className="border-primary/50 text-primary text-xs w-fit">
                                Step {index + 1}
                              </Badge>
                              <h3 className="text-lg md:text-xl font-bold text-foreground/90">{step.title}</h3>
                            </div>
                            <p className="text-sm md:text-base text-muted-foreground/80 leading-relaxed">
                              {step.description}
                            </p>
                            <ul className="space-y-1.5 md:space-y-2">
                              {step.details.map((detail, i) => (
                                <li
                                  key={i}
                                  className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground/80"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary flex-shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* ... existing important notes and FAQ sections with dynamic content ... */}
                <div className="max-w-4xl mx-auto mt-8">
                  <Card className="bg-primary/10 backdrop-blur-sm border-primary/30 p-4 md:p-6">
                    <div className="flex gap-3 md:gap-4">
                      <AlertCircle className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0 mt-1" />
                      <div className="space-y-2">
                        <h3 className="text-base md:text-lg font-bold text-foreground/90">Important Notes</h3>
                        <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground/80 leading-relaxed">
                          <li>• All wagers only count under code "COPPUS" on {platform}</li>
                          <li>• Abuse will be voided and may result in disqualification</li>
                          <li>• Wagers must be made during the competition period (ends {endDate})</li>
                          <li>• The leaderboard updates in real-time</li>
                          <li>• Winners must have a valid email address to receive prizes</li>
                          <li>• Coppus reserves the right to disqualify suspicious activity</li>
                        </ul>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="max-w-4xl mx-auto space-y-4 md:space-y-6 mt-8">
                  <h2 className="text-2xl md:text-3xl font-black text-foreground/90 text-center mb-6 md:mb-8">
                    Frequently Asked Questions
                  </h2>
                  {[
                    {
                      question: "How do I join the leaderboard?",
                      answer: `Simply use code COPPUS when wagering on ${platform} during Coppus's live streams. Your wagers will automatically be tracked.`,
                    },
                    {
                      question: "When does the competition end?",
                      answer: `The competition ends on ${endDate} at 12:00 PM EST. Check the leaderboard for the live countdown timer.`,
                    },
                    {
                      question: "How are winners determined?",
                      answer: `Winners are determined by the total amount wagered using code COPPUS. The top ${activePlatform === "shock" ? "10" : "7"} users with the highest wagers win prizes.`,
                    },
                    {
                      question: "When do I receive my prize?",
                      answer: `Prizes are distributed within 24 hours to ${platform} usernames after the competition ends.`,
                    },
                  ].map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <Card className="bg-card/40 backdrop-blur-sm border-primary/20 p-4 md:p-6">
                        <h3 className="text-base md:text-lg font-bold text-foreground/90 mb-2">{faq.question}</h3>
                        <p className="text-sm md:text-base text-muted-foreground/80 leading-relaxed">{faq.answer}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <div className="max-w-4xl mx-auto text-center pb-8 mt-8">
                  <Button
                    size="lg"
                    asChild
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 w-full sm:w-auto"
                  >
                    <Link href="/leaderboard">
                      View Leaderboard
                      <Trophy className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                    </Link>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  )
}
