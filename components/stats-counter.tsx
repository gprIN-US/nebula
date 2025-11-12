"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"

interface StatProps {
  endValue: number
  label: string
  suffix?: string
  prefix?: string
}

function StatCounter({ endValue, label, suffix = "", prefix = "" }: StatProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const duration = 2000 // 2 seconds

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      // Easing function
      const easeOutQuad = (t: number) => t * (2 - t)
      const easedProgress = easeOutQuad(progress)

      setCount(Math.floor(easedProgress * endValue))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, endValue])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="mb-2 text-5xl font-bold text-primary">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  )
}

export default function StatsCounter() {
  return (
    <section className="relative py-16 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h3 className="text-2xl font-bold text-foreground">Why Teams Love Nebula Metrics</h3>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-4">
          <StatCounter endValue={120} suffix="%" label="Faster Insights" prefix="+" />
          <StatCounter endValue={99.9} suffix="%" label="Uptime Guarantee" />
          <StatCounter endValue={300} suffix="+" label="Enterprise Teams" />
          <StatCounter endValue={1.2} suffix="M" label="Data Points/Second" />
        </div>
      </div>
    </section>
  )
}
