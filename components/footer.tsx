"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Github, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: { x: number; y: number; vx: number; vy: number }[] = []
    const particleCount = 50

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      })
    }

    let animationFrame: number

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.fillStyle = "rgba(18, 15, 40, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, 1, 0, Math.PI * 2)
        ctx.fillStyle = "#8739F9"
        ctx.globalAlpha = 0.5
        ctx.fill()
      })

      ctx.globalAlpha = 1
      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  const links = {
    product: ["Features", "Pricing", "Security", "Roadmap"],
    company: ["About", "Blog", "Careers", "Press"],
    resources: ["Documentation", "Help Center", "Community", "Status"],
    legal: ["Privacy", "Terms", "Cookie Policy", "Licenses"],
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionName: string) => {
    e.preventDefault()
    if (sectionName.toLowerCase() === "features") {
      const element = document.querySelector("section")
      element?.scrollIntoView({ behavior: "smooth" })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-border bg-card py-16 px-4">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <h3 className="mb-4 text-2xl font-bold text-foreground glow-text">Nebula Metrics</h3>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Transform your data into actionable insights with our next-generation AI analytics platform.
            </p>
            <div className="mb-6 flex gap-4">
              <button
                onClick={() => window.open("https://twitter.com", "_blank")}
                className="rounded-full bg-secondary p-2 text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </button>
              <button
                onClick={() => window.open("https://github.com", "_blank")}
                className="rounded-full bg-secondary p-2 text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </button>
              <button
                onClick={() => window.open("https://linkedin.com", "_blank")}
                className="rounded-full bg-secondary p-2 text-foreground transition-all hover:bg-primary hover:text-primary-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 Nebula Metrics. All rights reserved.</p>
          </motion.div>

          {Object.entries(links).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="mb-4 font-semibold capitalize text-foreground">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      onClick={(e) => handleLinkClick(e, item)}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </footer>
  )
}
