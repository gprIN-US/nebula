"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import FeatureCard from "./feature-card"
import { Activity, Brain, Database } from "lucide-react"

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const features = [
    {
      icon: Activity,
      title: "Real-Time AI Analytics",
      description:
        "Process millions of data points in milliseconds. Our AI engine delivers instant insights as your data flows in.",
    },
    {
      icon: Brain,
      title: "Predictive Insights",
      description:
        "Leverage advanced machine learning models to forecast trends, identify patterns, and make data-driven decisions.",
    },
    {
      icon: Database,
      title: "Unified Data Intelligence",
      description:
        "Connect all your data sources into a single, powerful platform. No more data silos or fragmented insights.",
    },
  ]

  return (
    <section id="features" ref={sectionRef} className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-4 text-4xl font-bold text-foreground md:text-5xl"
          >
            Everything You Need to Succeed
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            Powerful features designed to transform your data into actionable intelligence
          </motion.p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.2, // Staggered after heading and subheading
                ease: [0.33, 1, 0.68, 1],
              }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
