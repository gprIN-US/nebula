"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { Card } from "./ui/card"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setMousePosition({ x: x * 0.05, y: y * 0.05 }) // Subtle 5% movement
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = 300
    canvas.height = 100

    let animationFrame: number
    let offset = 0

    const animate = () => {
      if (!ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = "#8739F9"
      ctx.lineWidth = 2
      ctx.beginPath()

      for (let x = 0; x < canvas.width; x += 5) {
        const y = Math.sin((x + offset) * 0.02) * 15 + 50
        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }

      ctx.stroke()

      // Add gradient fill
      ctx.fillStyle = "rgba(135, 57, 249, 0.1)"
      ctx.fill()

      offset += 2
      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ scale: 1.03 }}
      animate={{
        rotateY: mousePosition.x * 0.5,
        rotateX: -mousePosition.y * 0.5,
        x: mousePosition.x,
        y: mousePosition.y,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
    >
      <Card
        className={`group relative h-full overflow-hidden border-border bg-card p-8 transition-all duration-300 ${
          isHovered ? "border-primary shadow-lg shadow-primary/20" : ""
        }`}
      >
        <div className="relative z-10">
          <motion.div
            className="mb-6 inline-flex rounded-lg bg-primary/10 p-3"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Icon className="h-8 w-8 text-primary" />
          </motion.div>

          <h3 className="mb-4 text-2xl font-bold text-card-foreground">{title}</h3>
          <p className="leading-relaxed text-muted-foreground">{description}</p>

          <div className="mt-6 overflow-hidden rounded-lg">
            <canvas ref={canvasRef} className="h-[100px] w-full" />
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
