"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const [sections, setSections] = useState<string[]>([])
  const [activeSection, setActiveSection] = useState<string>("")

  useEffect(() => {
    // Get all major sections
    const sectionIds = ["home", "features", "how-it-works", "testimonials", "pricing"]
    setSections(sectionIds)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ["home", "features", "how-it-works", "testimonials", "pricing"]
      sectionIds.forEach((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          const isVisible = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2
          if (isVisible) {
            setActiveSection(section)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Side dot navigation */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {sections.map((section, index) => {
          return (
            <motion.button
              key={section}
              onClick={() => {
                const element = document.getElementById(section)
                element?.scrollIntoView({ behavior: "smooth" })
              }}
              className="group relative"
              whileHover={{ scale: 1.5 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="h-3 w-3 rounded-full border-2 border-primary transition-colors"
                animate={{
                  backgroundColor: activeSection === section ? "#8739F9" : "transparent",
                  scale: activeSection === section ? 1.3 : 1,
                }}
                transition={{ duration: 0.3 }}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-card px-2 py-1 text-xs font-medium text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {section.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
              </span>
            </motion.button>
          )
        })}
      </div>
    </>
  )
}
