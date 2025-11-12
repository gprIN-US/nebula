"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import ParticlesBackground from "./particles-background"
import AnimatedButton from "./animated-button"
import { Play } from "lucide-react"

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)
  const [showDemo, setShowDemo] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }
    }

    const hero = heroRef.current
    if (hero) {
      hero.addEventListener("mousemove", handleMouseMove)
      return () => hero.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const titleWords = "Turn Data Into Decisions In Seconds".split(" ")

  return (
    <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <ParticlesBackground mousePosition={mousePosition} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <motion.div className="mb-6" initial="hidden" animate="visible">
          <motion.h1
            className="relative text-6xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl"
            style={{
              textShadow: "0 0 30px rgba(135, 57, 249, 0.6), 0 0 60px rgba(135, 57, 249, 0.4)",
            }}
            animate={{
              textShadow: [
                "0 0 30px rgba(135, 57, 249, 0.6), 0 0 60px rgba(135, 57, 249, 0.4)",
                "0 0 40px rgba(135, 57, 249, 0.8), 0 0 70px rgba(135, 57, 249, 0.5)",
                "0 0 30px rgba(135, 57, 249, 0.6), 0 0 60px rgba(135, 57, 249, 0.4)",
              ],
              y: [0, -5, 0],
            }}
            transition={{
              textShadow: {
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              },
              y: {
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              },
            }}
          >
            NEBULA METRICS
          </motion.h1>
        </motion.div>

        <motion.div className="mb-6" initial="hidden" animate="visible">
          <motion.h2
            className="text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl"
            initial="hidden"
            animate="visible"
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block glow-text"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.33, 1, 0.68, 1],
                }}
              >
                {word}&nbsp;
              </motion.span>
            ))}
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Next-Gen Analytics Platform
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          Transform your data into actionable insights with our next-generation AI analytics platform. Real-time
          processing, predictive modeling, and unified intelligence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <AnimatedButton variant="primary" size="lg" onClick={() => setShowDemo(true)}>
            Try Live Demo
          </AnimatedButton>
          <AnimatedButton
            variant="secondary"
            size="lg"
            onClick={() => {
              const videoSection = document.getElementById("demo-video")
              videoSection?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            <Play className="mr-2 h-4 w-4" />
            Watch Video
          </AnimatedButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 text-sm text-muted-foreground"
        >
          Trusted by leading enterprises worldwide
        </motion.div>
      </div>

      {showDemo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={() => setShowDemo(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative mx-4 max-w-4xl rounded-2xl border border-primary/30 bg-card p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowDemo(false)}
              className="absolute right-4 top-4 rounded-full bg-secondary p-2 text-foreground hover:bg-secondary/80"
            >
              ✕
            </button>
            <h3 className="mb-4 text-3xl font-bold text-foreground">Interactive Demo Dashboard</h3>
            <p className="mb-6 text-muted-foreground">
              Experience the power of real-time AI analytics. This interactive demo showcases how Nebula Metrics
              processes and visualizes your data instantly.
            </p>
            <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 p-8">
              <div className="grid h-full grid-cols-2 gap-4">
                <div className="rounded-lg bg-background/50 p-4">
                  <h4 className="mb-2 font-semibold text-foreground">Real-Time Metrics</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>✓ Processing Speed: 2.4ms</p>
                    <p>✓ Data Points: 1.2M</p>
                    <p>✓ Accuracy: 99.8%</p>
                  </div>
                </div>
                <div className="rounded-lg bg-background/50 p-4">
                  <h4 className="mb-2 font-semibold text-foreground">AI Predictions</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>✓ Trend Analysis: Active</p>
                    <p>✓ Anomaly Detection: On</p>
                    <p>✓ Forecasting: Enabled</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-4">
              <AnimatedButton variant="primary" onClick={() => alert("Redirecting to full demo...")}>
                Launch Full Demo
              </AnimatedButton>
              <AnimatedButton variant="secondary" onClick={() => setShowDemo(false)}>
                Close
              </AnimatedButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
