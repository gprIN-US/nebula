"use client"

import { motion } from "framer-motion"
import AnimatedButton from "./animated-button"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  const scrollToPricing = () => {
    const pricingSection = document.querySelector('[id*="pricing"]')
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10 p-12 text-center"
        >
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(135,57,249,0.2),transparent_70%)]"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-4 text-4xl font-bold text-foreground md:text-5xl"
            >
              Ready to See Your Data Differently?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            >
              Join thousands of companies using Nebula Metrics to make faster, smarter decisions with AI-powered
              analytics.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <AnimatedButton variant="primary" size="lg" onClick={scrollToPricing}>
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </AnimatedButton>
              <AnimatedButton
                variant="secondary"
                size="lg"
                onClick={() => {
                  window.open("mailto:sales@nebulametrics.com", "_blank")
                }}
              >
                Talk to Sales
              </AnimatedButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="mt-6 text-sm text-muted-foreground"
            >
              No credit card required • 14-day free trial • Cancel anytime
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
