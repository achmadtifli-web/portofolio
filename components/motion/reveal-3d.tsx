"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface Reveal3DProps {
  children: React.ReactNode
  className?: string
  delayMs?: number
}

/**
 * Scroll-triggered 3D entrance reveal for cards and sub-blocks.
 * Stays hidden until scrolled into view, then flips & rises smoothly in 3D space.
 */
export function Reveal3D({ children, className, delayMs = 0 }: Reveal3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44, rotateX: 10, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -80px 0px" }}
      transition={{
        duration: 0.65,
        delay: delayMs / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface Stagger3DGridProps {
  children: React.ReactNode
  className?: string
  staggerSec?: number
}

/**
 * Staggered 3D container that cascades child items as the grid enters the viewport.
 */
export function Stagger3DGrid({
  children,
  className,
  staggerSec = 0.07,
}: Stagger3DGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some", margin: "0px 0px -70px 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: staggerSec,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Stagger3DItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 36, rotateX: 12, scale: 0.95 },
        show: {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface Tilt3DProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  scaleOnHover?: number
  glare?: boolean
}

/**
 * Interactive 3D perspective tilt container with optional specular glare spotlight
 * that responds smoothly to pointer position.
 */
export function Tilt3D({
  children,
  className,
  maxTilt = 8,
  scaleOnHover = 1.02,
  glare = true,
}: Tilt3DProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [transform, setTransform] = React.useState<string>(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  )
  const [glarePos, setGlarePos] = React.useState({ x: 50, y: 50 })
  const [isHovering, setIsHovering] = React.useState(false)

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "touch") return
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return
      }

      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height

      const rotateY = (x - 0.5) * maxTilt * 2
      const rotateX = (0.5 - y) * maxTilt * 2

      setGlarePos({ x: x * 100, y: y * 100 })
      setTransform(
        `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, ${scaleOnHover})`
      )
    },
    [maxTilt, scaleOnHover]
  )

  const handlePointerEnter = React.useCallback(() => {
    setIsHovering(true)
  }, [])

  const handlePointerLeave = React.useCallback(() => {
    setIsHovering(false)
    setTransform(
      "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    )
  }, [])

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        transform,
        transition: isHovering
          ? "transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn("preserve-3d relative will-change-transform", className)}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          style={{
            opacity: isHovering ? 0.16 : 0,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.85), transparent 60%)`,
          }}
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300"
        />
      )}
    </div>
  )
}
