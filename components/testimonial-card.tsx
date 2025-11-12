"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  name: string
  role: string
  content: string
  avatar: string
}

export default function TestimonialCard({ name, role, content, avatar }: TestimonialCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      className="relative h-[300px] cursor-pointer perspective-1000"
      onHoverStart={() => setIsFlipped(true)}
      onHoverEnd={() => setIsFlipped(false)}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="relative h-full w-full transition-transform duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {/* Front */}
        <Card className="absolute inset-0 flex flex-col justify-between border-border bg-card p-8 backface-hidden">
          <div>
            <Quote className="mb-4 h-8 w-8 text-primary" />
            <p className="text-lg leading-relaxed text-card-foreground">{content}</p>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={avatar || "/placeholder.svg"} alt={name} />
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">{name}</p>
              <p className="text-sm text-muted-foreground">{role}</p>
            </div>
          </div>
        </Card>

        {/* Back */}
        <Card
          className="absolute inset-0 flex items-center justify-center border-border bg-gradient-to-br from-primary/20 to-accent/20 p-8 backface-hidden animate-pulse-glow"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: isFlipped ? 1 : 0 }} transition={{ delay: 0.2 }}>
              <p className="text-2xl font-bold text-foreground">{name}</p>
              <p className="mt-2 text-muted-foreground">{role}</p>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
