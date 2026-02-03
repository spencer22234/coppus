"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Hide loading screen after 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black"
          style={{ backgroundColor: "#000000" }}
        >
          {/* Animated background slashes */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-primary/30 to-transparent"
              style={{ left: "20%", top: "-50%" }}
              animate={{
                y: ["0%", "100%"],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
            <motion.div
              className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-primary/20 to-transparent"
              style={{ left: "50%", top: "-50%" }}
              animate={{
                y: ["0%", "100%"],
              }}
              transition={{
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                delay: 0.5,
              }}
            />
            <motion.div
              className="absolute h-[200%] w-[2px] bg-gradient-to-b from-transparent via-primary/20 to-transparent"
              style={{ left: "80%", top: "-50%" }}
              animate={{
                y: ["0%", "100%"],
              }}
              transition={{
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                delay: 1,
              }}
            />
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              {/* Pulsing glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/20 blur-2xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />

              {/* Avatar container with border */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="relative h-40 w-40 rounded-full border-4 border-primary p-1.5 shadow-2xl shadow-primary/50"
              >
                <div className="relative h-full w-full overflow-hidden rounded-full bg-black">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20%2885%29-ON8NkzkkTvHRxaPnA5QRmIlxb2jxPA.png"
                    alt="Coppus"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>

              {/* Rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-primary"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 1.2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />

              {/* Second rotating ring (opposite direction) */}
              <motion.div
                className="absolute inset-0 rounded-full border-[3px] border-transparent border-b-primary/50"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 1.8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
            </motion.div>

            {/* COPPUS text with animation */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center gap-3"
            >
              <h1 className="text-6xl font-black tracking-wider text-white drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                COPPUS
              </h1>
              <motion.div
                className="h-1.5 w-32 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent"
                animate={{
                  scaleX: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </motion.div>

            {/* Loading dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex gap-2"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
