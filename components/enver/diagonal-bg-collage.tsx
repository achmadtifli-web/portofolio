"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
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
 * Tilted diagonal 3D photo-collage background built from the user's
 * real achievement & organization photos. Each row drifts horizontally
 * in alternating left/right directions.
 */
export function DiagonalBgCollage() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#19191b]"
    >
      {/* Tilted Isometric / Diagonal Collage Plane */}
      <div
        className="absolute -inset-x-64 -inset-y-56 flex flex-col justify-center gap-5 opacity-[0.30]"
        style={{
          transform: "perspective(1200px) rotateX(12deg) rotateZ(-22deg) scale(1.1)",
        }}
      >
        {ROWS.map((row, rowIdx) => {
          const moveRight = rowIdx % 2 === 0
          return (
            <motion.div
              key={rowIdx}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: moveRight ? ["-10%", "6%"] : ["6%", "-10%"] }
              }
              transition={{
                duration: 24 + rowIdx * 4,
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
      </div>

      {/* Balanced Vignette Overlay for Foreground Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#19191b]/65 via-[#19191b]/35 to-[#19191b]/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#19191b_92%)]" />
    </div>
  )
}
