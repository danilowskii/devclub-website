"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"

export const Terminal = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn("w-full max-w-lg rounded-xl border border-color-border bg-color-surface p-4 font-mono text-sm text-color-foreground shadow-2xl", className)}>
      <div className="flex gap-1.5 mb-4">
        <div className="size-3 rounded-full bg-red-500" />
        <div className="size-3 rounded-full bg-yellow-500" />
        <div className="size-3 rounded-full bg-green-500" />
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  )
}

export const TypingAnimation = ({ children, className, duration = 50 }: { children: string; className?: string; duration?: number }) => {
  const [displayedText, setDisplayedText] = useState("")

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setDisplayedText(children.slice(0, i))
      i++
      if (i > children.length) clearInterval(timer)
    }, duration)
    return () => clearInterval(timer)
  }, [children, duration])

  return <div className={cn("font-mono", className)}>{displayedText}</div>
}

export const AnimatedSpan = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn("flex items-center gap-2", className)}
    >
      {children}
    </motion.div>
  )
}
