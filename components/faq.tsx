"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How does Nebula Metrics differ from other analytics platforms?",
    answer:
      "Nebula Metrics combines real-time AI analytics with predictive modeling in a unified platform. Our advanced machine learning models process data 10x faster than traditional solutions, giving you instant insights and accurate forecasts.",
  },
  {
    question: "Can I integrate Nebula Metrics with my existing tools?",
    answer:
      "Yes! Nebula Metrics offers seamless integrations with over 100+ popular tools including Salesforce, HubSpot, Google Analytics, AWS, and more. Our API allows custom integrations for any data source.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "We provide 24/7 email support for all plans, priority support for Professional plans, and dedicated account managers with custom SLAs for Enterprise customers. We also offer comprehensive documentation and weekly training webinars.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use bank-level encryption (AES-256), SOC 2 Type II compliance, and maintain ISO 27001 certification. Your data is stored in secure, redundant data centers with automatic backups and disaster recovery protocols.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer:
      "Yes, you can cancel your subscription at any time with no penalties. You'll continue to have access until the end of your current billing period, and you can export all your data before canceling.",
  },
]

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border-b border-border last:border-0"
    >
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-primary"
      >
        <span className="pr-8 text-lg font-semibold text-foreground">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted-foreground leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative py-24 px-4">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Everything you need to know about Nebula Metrics</p>
        </motion.div>

        <div className="rounded-2xl border border-border bg-card p-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
