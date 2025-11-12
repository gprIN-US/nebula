"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "./ui/card"
import AnimatedButton from "./animated-button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    monthlyPrice: 49,
    annualPrice: 39,
    description: "Perfect for small teams getting started",
    features: [
      "Up to 10,000 data points/month",
      "Real-time analytics",
      "Basic AI insights",
      "Email support",
      "7-day data retention",
    ],
  },
  {
    name: "Professional",
    monthlyPrice: 149,
    annualPrice: 119,
    description: "For growing businesses with complex needs",
    features: [
      "Up to 100,000 data points/month",
      "Advanced AI predictions",
      "Custom integrations",
      "Priority support",
      "30-day data retention",
      "Team collaboration",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: 499,
    annualPrice: 399,
    description: "For large organizations at scale",
    features: [
      "Unlimited data points",
      "Full AI suite",
      "Dedicated support",
      "Custom SLA",
      "Unlimited data retention",
      "Advanced security",
      "On-premise deployment",
    ],
  },
]

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName)
  }

  return (
    <section id="pricing" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Simple, Transparent Pricing</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>

          <motion.div className="inline-flex items-center gap-4 rounded-full bg-secondary p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                !isAnnual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                isAnnual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual
              <AnimatePresence>
                {isAnnual && (
                  <motion.span
                    initial={{ scale: 0, x: -10 }}
                    animate={{ scale: 1, x: 0 }}
                    exit={{ scale: 0, x: -10 }}
                    className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground"
                  >
                    Save 20%
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: plan.popular ? 1.08 : 1.05,
                y: -10,
                zIndex: 10,
              }}
            >
              <Card
                className={`relative h-full overflow-hidden border-border bg-card p-8 transition-all duration-300 ${
                  plan.popular ? "border-primary shadow-lg shadow-primary/20 glow" : "hover:border-primary/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="mb-2 text-2xl font-bold text-card-foreground">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isAnnual ? "annual" : "monthly"}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-baseline gap-2"
                    >
                      <span className="text-5xl font-bold text-foreground">
                        ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <AnimatedButton
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                  onClick={() => handleSelectPlan(plan.name)}
                >
                  Get Started
                </AnimatedButton>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedPlan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={() => setSelectedPlan(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative mx-4 max-w-md rounded-2xl border border-primary/30 bg-card p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute right-4 top-4 rounded-full bg-secondary p-2 text-foreground hover:bg-secondary/80"
            >
              ✕
            </button>
            <h3 className="mb-4 text-2xl font-bold text-foreground">Start Your {selectedPlan} Plan</h3>
            <p className="mb-6 text-muted-foreground">
              Begin your 14-day free trial with the {selectedPlan} plan. No credit card required.
            </p>
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Your work email"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="Company name"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <div className="mt-6 flex gap-4">
              <AnimatedButton variant="primary" className="flex-1" onClick={() => alert("Starting your free trial...")}>
                Start Free Trial
              </AnimatedButton>
              <AnimatedButton variant="secondary" onClick={() => setSelectedPlan(null)}>
                Cancel
              </AnimatedButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
