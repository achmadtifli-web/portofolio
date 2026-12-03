"use client"

import * as React from "react"
import { MotionConfig, motion } from "motion/react"

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

interface SectionRevealProps {
  children: React.ReactNode
  id?: string
  className?: string
  delay?: number
}

/**
 * Reusable scroll-reveal wrapper for major page sections using `motion.section`.
 * Keeps sections hidden below the fold and animates them in once scrolled ~100px into view.
 */
export function SectionReveal({
  children,
  id,
  className,
  delay = 0,
}: SectionRevealProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 56, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -100px 0px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.section>
  )
}
