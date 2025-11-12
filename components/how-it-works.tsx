"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Database, Cpu, TrendingUp, Rocket } from "lucide-react"

const steps = [
  {
    icon: Database,
    title: "Collect",
    description: "Seamlessly integrate data from all your sources into one unified platform",
  },
  {
    icon: Cpu,
    title: "Process",
    description: "Our AI engine analyzes and transforms your raw data in real-time",
  },
  {
    icon: TrendingUp,
    title: "Predict",
    description: "Machine learning models generate predictive insights and forecasts",
  },
  {
    icon: Rocket,
    title: "Deploy",
    description: "Take action with confidence using data-driven recommendations",
  },
]

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [activeStep, setActiveStep] = useState(0)
  const [pathLength, setPathLength] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  useEffect(() => {
    if (svgRef.current) {
      const path = svgRef.current.querySelector("path")
      if (path) {
        setPathLength(path.getTotalLength())
      }
    }
  }, [])

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const stepIndex = Math.min(Math.floor(latest * steps.length * 1.5), steps.length - 1)
      setActiveStep(stepIndex)
    })

    return () => unsubscribe()
  }, [scrollYProgress])

  const strokeDashoffset = useTransform(scrollYProgress, [0, 0.8], [pathLength, 0])

  return (
    <section id="how-it-works" ref={containerRef} className="relative overflow-hidden py-32 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">How It Works</h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Four simple steps to transform your data into insights
          </p>
        </motion.div>

        <svg
          ref={svgRef}
          className="absolute left-1/2 top-32 hidden h-[calc(100%-8rem)] w-full max-w-5xl -translate-x-1/2 md:block"
          style={{ zIndex: 0 }}
        >
          <motion.path
            d="M 600,100 L 600,250 L 600,400 L 600,550"
            stroke="#8739F9"
            strokeWidth="3"
            fill="none"
            strokeDasharray={pathLength}
            style={{ strokeDashoffset }}
            opacity={0.5}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8739F9" />
              <stop offset="100%" stopColor="#3D00E0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative space-y-24">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = activeStep >= index

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
                className={`relative flex flex-col items-center gap-8 md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      delay: index * 0.1,
                    }}
                    viewport={{ once: true }}
                    className="mb-4 inline-flex"
                  >
                    <div
                      className={`rounded-lg p-4 transition-all duration-300 ${
                        isActive ? "bg-primary/20 text-primary glow" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-12 w-12" />
                    </div>
                  </motion.div>

                  <h3
                    className={`mb-3 text-3xl font-bold transition-colors ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="max-w-md text-lg leading-relaxed text-muted-foreground mx-auto md:mx-0">
                    {step.description}
                  </p>
                </div>

                {/* Connector dot */}
                <motion.div
                  className="relative z-10 h-6 w-6 rounded-full border-4 border-background md:block hidden"
                  animate={{
                    backgroundColor: isActive ? "#8739F9" : "#2a2640",
                    scale: isActive ? 1.3 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Spacer for layout */}
                <div className="flex-1" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
