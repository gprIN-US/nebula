"use client"

import { motion } from "framer-motion"
import TestimonialCard from "./testimonial-card"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Analytics, TechCorp",
    content:
      "Nebula Metrics transformed how we handle data. The real-time insights have helped us make faster, smarter decisions.",
    avatar: "/professional-woman-diverse.png",
  },
  {
    name: "Michael Rodriguez",
    role: "CTO, DataFlow Inc",
    content:
      "The predictive capabilities are incredible. We've reduced costs by 40% while improving accuracy significantly.",
    avatar: "/professional-man.jpg",
  },
  {
    name: "Emily Watson",
    role: "Data Scientist, AI Labs",
    content: "Best analytics platform I've used. The unified data intelligence feature alone is worth the investment.",
    avatar: "/data-scientist-workspace.png",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Trusted by Industry Leaders</h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            See what our customers have to say about Nebula Metrics
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: [0.33, 1, 0.68, 1],
              }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
