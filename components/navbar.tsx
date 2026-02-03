"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Circle, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const pathname = usePathname()
  const [isLive, setIsLive] = useState(false)
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
      document.body.style.position = "fixed"
      document.body.style.width = "100%"
    } else {
      document.body.style.overflow = ""
      document.body.style.position = ""
      document.body.style.width = ""
    }
    return () => {
      document.body.style.overflow = ""
      document.body.style.position = ""
      document.body.style.width = ""
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const checkLiveStatus = async () => {
      try {
        const response = await fetch("/api/live-status")
        const data = await response.json()
        setIsLive(data?.isLive || false)
      } catch (error) {
        console.error("Failed to check live status:", error)
        setIsLive(false)
      } finally {
        setLoading(false)
      }
    }

    checkLiveStatus()
    const interval = setInterval(checkLiveStatus, 60000)

    return () => clearInterval(interval)
  }, [])

  const links = [
    { href: "/", label: "Home" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/instructions", label: "Instructions" },
  ]

  return (
    <>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black z-[9999] md:hidden"
            style={{ backgroundColor: "#000000" }}
          >
            <div className="flex flex-col h-full p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-16 flex-shrink-0">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                >
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2885%29-ON8NkzkkTvHRxaPnA5QRmIlxb2jxPA.png"
                    alt="Coppus Avatar"
                    className="h-14 w-14 object-contain rounded-full border-2 border-primary/50"
                  />
                  <span className="text-2xl font-black text-white tracking-wide">COPPUS</span>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:bg-primary/10 -mr-2"
                >
                  <X className="h-8 w-8 text-primary" />
                </Button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-8 flex-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-3xl font-bold transition-colors ${
                      pathname === link.href ? "text-primary" : "text-white/90 hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-primary/20"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Desktop Logo */}
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2885%29-ON8NkzkkTvHRxaPnA5QRmIlxb2jxPA.png"
                  alt="Coppus Avatar"
                  className="h-10 w-10 md:h-12 md:w-12 object-contain"
                />
                <span className="text-xl md:text-2xl font-black text-primary neon-text tracking-wide">COPPUS</span>
              </Link>

              {!loading && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-primary/30">
                  <motion.div
                    animate={
                      isLive
                        ? {
                            scale: [1, 1.2, 1],
                            opacity: [1, 0.7, 1],
                          }
                        : {}
                    }
                    transition={{
                      duration: 1.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  >
                    <Circle
                      className={`h-2.5 w-2.5 ${isLive ? "fill-green-500 text-green-500" : "fill-gray-500 text-gray-500"}`}
                    />
                  </motion.div>
                  <span className={`text-xs font-bold ${isLive ? "text-green-500" : "text-gray-500"}`}>
                    {isLive ? "LIVE" : "OFFLINE"}
                  </span>
                </div>
              )}
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-bold transition-all hover:text-primary hover:scale-105 ${
                    pathname === link.href ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-primary/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-primary" /> : <Menu className="h-6 w-6 text-primary" />}
            </Button>
          </div>
        </div>
      </motion.nav>
    </>
  )
}
