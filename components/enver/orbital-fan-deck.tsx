"use client"

import * as React from "react"
import { motion, type PanInfo, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface OrbitalDeckItem {
  number: string
  title: string
}

interface OrbitalFanDeckProps<T extends OrbitalDeckItem> {
  items: T[]
  activeIndex: number
  onActiveIndexChange: React.Dispatch<React.SetStateAction<number>>
  labelPrefix: string
  paused?: boolean
  cardSizeClassName?: string
  renderCard: (
    item: T,
    ctx: { isCenter: boolean; index: number; bringToCenter: () => void }
  ) => React.ReactNode
}

function normalizeDelta(delta: number, total: number): number {
  if (total <= 3) return delta
  let d = ((delta % total) + total) % total
  if (d > total / 2) d -= total
  return d
}

const ORBIT_RADIUS = 840
const STEP_ANGLE_DEG = 13

/**
 * Shared Orbital Arc Fan Deck (inspired by ORBIT-5-01-LITE.mp4).
 * Reused across Projects and Achievements to avoid duplicating orbital math,
 * auto-orbit timers, drag/swipe gestures, curved horizon, and pagination controls.
 */
export function OrbitalFanDeck<T extends OrbitalDeckItem>({
  items,
  activeIndex,
  onActiveIndexChange,
  labelPrefix,
  paused = false,
  cardSizeClassName = "h-[330px] w-[240px] sm:h-[370px] sm:w-[270px]",
  renderCard,
}: OrbitalFanDeckProps<T>) {
  const [isHovered, setIsHovered] = React.useState(false)
  const prefersReducedMotion = useReducedMotion()
  const total = items.length

  const orbitNext = React.useCallback(() => {
    onActiveIndexChange((prev) => (prev + 1) % total)
  }, [onActiveIndexChange, total])

  const orbitPrev = React.useCallback(() => {
    onActiveIndexChange((prev) => (prev - 1 + total) % total)
  }, [onActiveIndexChange, total])

  React.useEffect(() => {
    if (paused || isHovered || prefersReducedMotion || total <= 1) {
      return
    }
    const timer = window.setInterval(() => {
      onActiveIndexChange((prev) => (prev + 1) % total)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [paused, isHovered, prefersReducedMotion, onActiveIndexChange, total])

  const handleDragEnd = React.useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x > 60 || info.velocity.x > 350) {
        orbitPrev()
      } else if (info.offset.x < -60 || info.velocity.x < -350) {
        orbitNext()
      }
    },
    [orbitNext, orbitPrev]
  )

  const currentItem = items[activeIndex] ?? items[0]

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
      className="relative mt-10 flex flex-col items-center"
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={handleDragEnd}
        className="relative flex h-[390px] w-full origin-center scale-[0.76] cursor-grab items-center justify-center active:cursor-grabbing sm:h-[440px] sm:scale-90 lg:h-[470px] lg:scale-100"
      >
        {items.map((item, idx) => {
          const delta = normalizeDelta(idx - activeIndex, total)
          const absDelta = Math.abs(delta)
          const isCenter = delta === 0
          const maxVisibleDelta = total === 4 ? 1.5 : 2.5
          const angleDeg = delta * STEP_ANGLE_DEG
          const angleRad = (angleDeg * Math.PI) / 180
          const x = Math.sin(angleRad) * ORBIT_RADIUS
          const y = (1 - Math.cos(angleRad)) * ORBIT_RADIUS
          const scale = isCenter ? 1 : Math.max(0.86, 1 - absDelta * 0.05)
          const opacity = absDelta > maxVisibleDelta ? 0 : 1

          return (
            <motion.div
              key={item.number}
              animate={{ x, y, rotate: angleDeg, scale, opacity }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
                mass: 0.95,
              }}
              style={{ zIndex: 30 - absDelta * 5 }}
              onClick={() => {
                if (!isCenter) onActiveIndexChange(idx)
              }}
              className={cn(
                "absolute top-4 select-none",
                cardSizeClassName,
                isCenter ? "cursor-default" : "cursor-pointer",
                absDelta > maxVisibleDelta && "pointer-events-none"
              )}
            >
              {renderCard(item, {
                isCenter,
                index: idx,
                bringToCenter: () => onActiveIndexChange(idx),
              })}
            </motion.div>
          )
        })}

        {/* Curved Horizon Arc at Bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-52 left-1/2 z-40 h-[280px] w-[140%] -translate-x-1/2 rounded-[100%] border-t border-white/15 bg-[#19191b]/95 shadow-[0_-20px_50px_rgba(0,0,0,0.65)]"
        />
      </motion.div>

      {/* Orbital Controls & Indicators */}
      <div className="relative z-40 -mt-6 flex flex-wrap items-center justify-center gap-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={orbitPrev}
          aria-label={`${labelPrefix} sebelumnya`}
          className="h-9 rounded-full border-white/20 bg-[#1e1e20] px-4 text-xs font-medium text-white hover:border-[#5454d4] hover:bg-[#5454d4]"
        >
          Prev
        </Button>

        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label={`Pilih ${labelPrefix}`}
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${labelPrefix} ${item.number}: ${item.title}`}
                onClick={() => onActiveIndexChange(idx)}
                className="flex min-h-[36px] min-w-[20px] items-center justify-center focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    isActive
                      ? "w-6 bg-[#5454d4]"
                      : "w-2 bg-white/25 hover:bg-white/55"
                  )}
                />
              </button>
            )
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={orbitNext}
          aria-label={`${labelPrefix} berikutnya`}
          className="h-9 rounded-full border-white/20 bg-[#1e1e20] px-4 text-xs font-medium text-white hover:border-[#5454d4] hover:bg-[#5454d4]"
        >
          Next
        </Button>
      </div>

      {currentItem && (
        <p className="relative z-40 mt-2 text-xs font-medium tracking-wider text-white/60">
          {currentItem.number} / {String(total).padStart(2, "0")} —{" "}
          {currentItem.title}
        </p>
      )}
    </div>
  )
}
