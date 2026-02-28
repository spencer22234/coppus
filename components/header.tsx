"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home", icon: "/images/icon-home.png" },
  { href: "/leaderboard", label: "Leaderboard", icon: "/images/icon-trophy.png" },
  { href: "/offers", label: "Offers", icon: "/images/icon-money.png", badge: "NEW" },
  { href: "/rewards", label: "Free $21", icon: "/images/icon-money.png", badge: "EXCLUSIVE" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Image src="/images/onzki-logo.webp" alt="Onzki" width={40} height={40} className="h-8 w-auto object-contain" unoptimized />
          <span className="text-xl font-bold text-foreground">Onzki</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            
            // Disabled nav items (like Leaderboard with COMING SOON)
            if (link.disabled) {
              return (
                <span
                  key={link.href}
                  className="relative text-muted-foreground/50 font-medium text-base flex items-center gap-2 cursor-default select-none"
                >
                  <Image src={link.icon || "/placeholder.svg"} alt="" width={16} height={16} className="w-4 h-4 opacity-40 invert" />
                  {link.label}
                  {link.badge && (
                    <span className="absolute -top-2.5 -right-6 bg-accent-blue text-white text-[7px] font-bold uppercase px-1.5 py-0.5 rounded whitespace-nowrap">
                      {link.badge}
                    </span>
                  )}
                </span>
              )
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link relative text-muted-foreground font-medium text-base flex items-center gap-2 ${isActive ? "nav-link-active" : ""}`}
              >
                <Image src={link.icon || "/placeholder.svg"} alt="" width={16} height={16} className={`nav-icon w-4 h-4 invert transition-opacity duration-150 ${isActive ? "opacity-90" : "opacity-60"}`} />
                {link.label}
                {link.badge && (
                  <span className="absolute -top-2.5 -right-4 bg-accent-blue text-white text-[8px] font-bold uppercase px-1.5 py-0.5 rounded">
                    {link.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          
        </div>

        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              
              // Disabled mobile nav items
              if (link.disabled) {
                return (
                  <span
                    key={link.href}
                    className="relative font-medium py-2 flex items-center gap-2 text-muted-foreground/50 cursor-default select-none"
                  >
                    <Image src={link.icon || "/placeholder.svg"} alt="" width={18} height={18} className="w-4.5 h-4.5 invert opacity-40" />
                    {link.label}
                    {link.badge && (
                      <span className="bg-accent-blue text-white text-[7px] font-bold uppercase px-1.5 py-0.5 rounded ml-1">
                        {link.badge}
                      </span>
                    )}
                  </span>
                )
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-medium py-2 flex items-center gap-2 transition-colors duration-150 ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  onClick={() => setIsOpen(false)}
                >
                  <Image src={link.icon || "/placeholder.svg"} alt="" width={18} height={18} className={`w-4.5 h-4.5 invert transition-opacity duration-150 ${isActive ? "opacity-90" : "opacity-60"}`} />
                  {link.label}
                  {link.badge && (
                    <span className="bg-accent-blue text-white text-[8px] font-bold uppercase px-1.5 py-0.5 rounded ml-1">
                      {link.badge}
                    </span>
                  )}
                </Link>
              )
            })}
            <a
              href="https://stake.com/?c=onzki"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-primary w-full mt-2 py-3 h-auto inline-flex items-center justify-center gap-2"
            >
              Join Stake
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
