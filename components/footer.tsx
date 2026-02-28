"use client"

import Link from "next/link"
import { SiDiscord, SiKick, SiYoutube } from "@icons-pack/react-simple-icons"

const socialLinks = [
  { href: "https://kick.com/onzki", icon: SiKick, label: "Kick" },
  { href: "https://discord.com/invite/onzki", icon: SiDiscord, label: "Discord" },
  { href: "https://youtube.com/OnzkiSlots", icon: SiYoutube, label: "YouTube" },
]

const quickLinks = [
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/rewards", label: "Rewards" },
]

export function Footer() {
  return (
    <footer className="relative" style={{ background: "#080E16", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="container mx-auto px-4 py-12 relative z-10 max-w-[1100px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-14">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-foreground tracking-wide uppercase text-sm mb-3">{"Onzki"}</h3>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xs">
              We do not take responsibility for any losses from gambling in casinos and betting sites which are linked
              or promoted on our website(s). As a player, you are responsible for your bets.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Partners</h4>
            <a
              href="https://stake.com/?c=onzki"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              {"Stake"}
            </a>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Community</h4>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground transition-all duration-200 hover:text-[#3EC1F3]"
                  style={{ background: "#111C26", border: "1px solid rgba(62,193,243,0.1)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 12px -3px rgba(62,193,243,0.3)"; e.currentTarget.style.borderColor = "rgba(62,193,243,0.3)" }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = "rgba(62,193,243,0.1)" }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="text-muted-foreground text-xs">
            &copy; 2026 Onzki. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
