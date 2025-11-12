"use client"

import { useEffect, useState } from "react"
import ParticlesBackground from "./particles-background"

export default function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const getGradientForScroll = () => {
    const scrollPercent = Math.min(scrollY / (document.body.scrollHeight - window.innerHeight), 1)

    if (scrollPercent < 0.25) {
      // Hero: deep purple / dark
      return "radial-gradient(circle at 20% 50%, rgba(135, 57, 249, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(61, 0, 224, 0.1) 0%, transparent 50%)"
    } else if (scrollPercent < 0.5) {
      // Features: warmer violet
      return "radial-gradient(circle at 50% 30%, rgba(175, 97, 249, 0.12) 0%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(135, 57, 249, 0.08) 0%, transparent 50%)"
    } else if (scrollPercent < 0.75) {
      // Testimonials: calmer mid-tone
      return "radial-gradient(circle at 30% 50%, rgba(100, 80, 220, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(61, 0, 224, 0.08) 0%, transparent 50%)"
    } else {
      // Pricing: brighter to highlight CTA
      return "radial-gradient(circle at 50% 50%, rgba(135, 57, 249, 0.18) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(175, 97, 249, 0.12) 0%, transparent 50%)"
    }
  }

  return (
    <div className="fixed inset-0 z-0">
      <div
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          background: getGradientForScroll(),
        }}
      />
      <ParticlesBackground mousePosition={mousePosition} scrollY={scrollY} />
    </div>
  )
}
