"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

interface ParallaxTransitionProps {
  variant?: "diagonal" | "wave" | "curtain"
}

export default function ParallaxTransition({ variant = "diagonal" }: ParallaxTransitionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  if (variant === "diagonal") {
    return (
      <div ref={ref} className="relative h-32 overflow-hidden">
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
      </div>
    )
  }

  if (variant === "wave") {
    return (
      <div ref={ref} className="relative h-32 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <motion.path
            d="M0,50 Q300,100 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="url(#waveGradient)"
            style={{ y }}
            opacity={opacity}
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(135, 57, 249, 0.1)" />
              <stop offset="50%" stopColor="rgba(61, 0, 224, 0.1)" />
              <stop offset="100%" stopColor="rgba(135, 57, 249, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  // Curtain variant
  return (
    <div ref={ref} className="relative h-32 overflow-hidden">
      <motion.div
        style={{ scale, opacity }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
      />
    </div>
  )
}
