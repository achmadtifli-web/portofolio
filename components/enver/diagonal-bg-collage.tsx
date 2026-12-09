"use client"

import * as React from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import { ACHIEVEMENTS, ORGANIZATIONS } from "@/lib/portfolio-data"

const ALL_IMAGES = [
  ...ACHIEVEMENTS.map((a) => ({ src: a.imageSrc, alt: a.title })),
  ...ORGANIZATIONS.map((o) => ({ src: o.imageSrc, alt: o.title })),
]

const ROWS = [
  [
    ALL_IMAGES[0],
    ALL_IMAGES[1],
    ALL_IMAGES[2],
    ALL_IMAGES[10],
    ALL_IMAGES[3],
    ALL_IMAGES[4],
    ALL_IMAGES[0],
    ALL_IMAGES[1],
  ],
  [
    ALL_IMAGES[5],
    ALL_IMAGES[11],
    ALL_IMAGES[6],
    ALL_IMAGES[7],
    ALL_IMAGES[12],
    ALL_IMAGES[8],
    ALL_IMAGES[5],
    ALL_IMAGES[11],
  ],
  [
    ALL_IMAGES[9],
    ALL_IMAGES[3],
    ALL_IMAGES[10],
    ALL_IMAGES[1],
    ALL_IMAGES[6],
    ALL_IMAGES[2],
    ALL_IMAGES[9],
    ALL_IMAGES[3],
  ],
  [
    ALL_IMAGES[12],
    ALL_IMAGES[4],
    ALL_IMAGES[8],
    ALL_IMAGES[11],
    ALL_IMAGES[7],
    ALL_IMAGES[5],
    ALL_IMAGES[12],
    ALL_IMAGES[4],
  ],
]

/**
 * Interactive tilted diagonal 3D photo-collage background built from the user's
 * real achievement & organization photos:
 * - Faster alternating left/right row drift
 * - Responds to pointer movement with 3D tilt & cursor spotlight
 * - Responds to scroll with subtle vertical parallax
 */
export function DiagonalBgCollage() {
  const prefersReducedMotion = useReducedMotion()

  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 22 })
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 22 })

  const rotateY = useTransform(smoothX, [0, 1], [-5, 5])
  const rotateX = useTransform(smoothY, [0, 1], [16, 8])
  const parallaxX = useTransform(smoothX, [0, 1], [24, -24])

  const spotX = useTransform(smoothX, [0, 1], ["15%", "85%"])
  const spotY = useTransform(smoothY, [0, 1], ["15%", "85%"])
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${spotX} ${spotY}, rgba(84, 84, 212, 0.22), transparent 70%)`

  const { scrollYProgress } = useScroll()
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [30, -50])

  React.useEffect(() => {
    if (prefersReducedMotion) return
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      pointerX.set(e.clientX / window.innerWidth)
      pointerY.set(e.clientY / window.innerHeight)
    }
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    return () => window.removeEventListener("pointermove", handlePointerMove)
  }, [pointerX, pointerY, prefersReducedMotion])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#19191b]"
    >
      {/* Interactive Tilted 3D Diagonal Collage Plane */}
      <motion.div
        className="absolute -inset-x-64 -inset-y-56 flex flex-col justify-center gap-5 opacity-[0.32]"
        style={
          prefersReducedMotion
            ? {
                transform:
                  "perspective(1200px) rotateX(12deg) rotateZ(-22deg) scale(1.12)",
              }
            : {
                transformPerspective: 1200,
                rotateX,
                rotateY,
                rotateZ: -22,
                x: parallaxX,
                y: scrollParallaxY,
                scale: 1.12,
              }
        }
      >
        {ROWS.map((row, rowIdx) => {
          const moveRight = rowIdx % 2 === 0
          return (
            <motion.div
              key={rowIdx}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: moveRight ? ["-14%", "8%"] : ["8%", "-14%"] }
              }
              transition={{
                duration: 12 + rowIdx * 2,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              className="flex shrink-0 items-center gap-5"
            >
              {row.map((img, itemIdx) => (
                <div
                  key={`${rowIdx}-${itemIdx}`}
                  className="w-[210px] shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-[#1e1e20] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:w-[270px]"
                >
                  <img
                    src={img.src}
                    alt=""
                    width={270}
                    height={170}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>
              ))}
            </motion.div>
          )
        })}
      </motion.div>

      {/* Interactive Cursor Spotlight Glow */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ background: spotlightBg }}
          className="absolute inset-0"
        />
      )}

      {/* Balanced Vignette Overlay for Foreground Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#19191b]/65 via-[#19191b]/35 to-[#19191b]/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#19191b_92%)]" />
    </div>
  )
}
