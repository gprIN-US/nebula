"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import AnimatedButton from "./animated-button"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)

      // Track active section
      const sections = ["home", "features", "how-it-works", "testimonials", "pricing"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const navItems = [
    { id: "features", label: "Features" },
    { id: "how-it-works", label: "How It Works" },
    { id: "testimonials", label: "Testimonials" },
    { id: "pricing", label: "Pricing" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="relative text-xl font-bold"
            whileHover={{ scale: 1.05 }}
            animate={{
              scale: isScrolled ? 0.9 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            <motion.span
              className="relative inline-block text-foreground"
              style={{
                textShadow: "0 0 20px rgba(135, 57, 249, 0.5), 0 0 40px rgba(135, 57, 249, 0.3)",
              }}
              animate={{
                textShadow: [
                  "0 0 20px rgba(135, 57, 249, 0.5), 0 0 40px rgba(135, 57, 249, 0.3)",
                  "0 0 30px rgba(135, 57, 249, 0.7), 0 0 50px rgba(135, 57, 249, 0.4)",
                  "0 0 20px rgba(135, 57, 249, 0.5), 0 0 40px rgba(135, 57, 249, 0.3)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              NEBULA METRICS
            </motion.span>
          </motion.button>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 rounded-lg bg-primary/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <AnimatedButton variant="primary" size="sm" onClick={() => scrollToSection("pricing")}>
            Get Started
          </AnimatedButton>
        </div>
      </div>
    </motion.nav>
  )
}
