"use client"

import * as React from "react"
import { Pause, Play, RotateCw, ZoomIn } from "lucide-react"
import { motion, type PanInfo, useReducedMotion } from "motion/react"

import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ACHIEVEMENTS, type AchievementItem } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

function normalizeDelta(delta: number, total: number): number {
  let d = ((delta % total) + total) % total
  if (d > total / 2) d -= total
  return d
}

export function AchievementsSection() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isAutoSpin, setIsAutoSpin] = React.useState(true)
  const [isPausedByHover, setIsPausedByHover] = React.useState(false)
  const [selectedAchievement, setSelectedAchievement] =
    React.useState<AchievementItem | null>(null)

  const prefersReducedMotion = useReducedMotion()
  const total = ACHIEVEMENTS.length
  const stepAngle = 360 / total

  const spinNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const spinPrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  React.useEffect(() => {
    if (!isAutoSpin || isPausedByHover || prefersReducedMotion || selectedAchievement) {
      return
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [isAutoSpin, isPausedByHover, prefersReducedMotion, selectedAchievement, total])

  const handleDragEnd = React.useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x > 60 || info.velocity.x > 350) {
        spinPrev()
      } else if (info.offset.x < -60 || info.velocity.x < -350) {
        spinNext()
      }
    },
    [spinNext, spinPrev]
  )

  const currentItem = ACHIEVEMENTS[activeIndex]

  return (
    <SectionReveal
      id="achievements"
      className="relative mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[120px] lg:py-24"
    >
      {/* Decorative accents matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-8 hidden -rotate-[27deg] lg:block lg:right-[140px]"
      >
        <img
          src="/assets/circles-1.svg"
          alt=""
          width={48}
          height={48}
          className="size-12"
        />
        <img
          src="/assets/circles-2.svg"
          alt=""
          width={48}
          height={48}
          className="-mt-6 ml-4 size-12"
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
            ACHIEVEMENTS (01–10)
          </p>
          <h2 className="font-display mt-2 text-[34px] leading-[1.16] font-bold text-white sm:text-[48px]">
            Beberapa pencapaian.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#1e1e20] px-3.5 py-1.5 text-xs text-white/70 md:inline-flex">
            <RotateCw className="size-3.5 text-[#8b8bff]" aria-hidden="true" />
            Geser atau klik kartu
          </span>
        </div>
      </div>

      {/* 3D Rotating Wheel Stage */}
      <div
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        onFocusCapture={() => setIsPausedByHover(true)}
        onBlurCapture={() => setIsPausedByHover(false)}
        className="mt-12 flex flex-col items-center"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          style={{ perspective: 1400 }}
          className="relative flex h-[450px] w-full cursor-grab items-center justify-center overflow-visible active:cursor-grabbing sm:h-[490px]"
        >
          {/* Subtle glowing wheel ring on the floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 h-24 w-[82%] max-w-[780px] rounded-full border border-[#5454d4]/25 bg-[#5454d4]/5 blur-sm"
            style={{ transform: "rotateX(75deg)" }}
          />

          {ACHIEVEMENTS.map((item, idx) => {
            const delta = normalizeDelta(idx - activeIndex, total)
            const angleDeg = delta * stepAngle
            const angleRad = (angleDeg * Math.PI) / 180
            const absDelta = Math.abs(delta)
            const isFront = delta === 0

            // Wheel radius in px
            const radiusX = 340
            const radiusZ = 220
            const x = Math.sin(angleRad) * radiusX
            const z = (Math.cos(angleRad) - 1) * radiusZ
            const scale = isFront ? 1 : Math.max(0.62, 1 - absDelta * 0.14)
            const opacity =
              absDelta > 2.5 ? 0 : isFront ? 1 : Math.max(0.28, 1 - absDelta * 0.3)

            return (
              <motion.div
                key={item.number}
                animate={{
                  x,
                  z,
                  rotateY: -angleDeg * 0.72,
                  scale,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  zIndex: 30 - absDelta * 5,
                  transformStyle: "preserve-3d",
                }}
                onClick={() => {
                  if (!isFront) {
                    setActiveIndex(idx)
                  }
                }}
                className={cn(
                  "absolute w-[300px] sm:w-[400px]",
                  isFront ? "pointer-events-auto" : "cursor-pointer",
                  absDelta > 2.5 && "pointer-events-none"
                )}
              >
                <Card
                  className={cn(
                    "overflow-hidden rounded-[16px] border bg-[#1e1e20] p-0 shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-colors",
                    isFront
                      ? "border-[#5454d4]/70 shadow-[0_24px_70px_rgba(84,84,212,0.28)]"
                      : "border-white/10 brightness-75 hover:brightness-95"
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#19191b]">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      width={400}
                      height={250}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-[#5454d4] px-3 py-1 text-xs font-bold text-white shadow">
                      {item.number}
                    </span>

                    {isFront && (
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedAchievement(item)
                        }}
                        aria-label={`Lihat bukti sertifikat ${item.title}`}
                        className="absolute right-3 bottom-3 h-9 gap-1.5 rounded-md border border-white/15 bg-[#19191b]/85 px-3 text-xs font-medium text-white backdrop-blur-sm hover:bg-[#5454d4]"
                      >
                        <ZoomIn className="size-3.5" aria-hidden="true" />
                        Lihat Bukti
                      </Button>
                    )}
                  </div>

                  <CardContent className="p-5 sm:p-6">
                    <h3 className="line-clamp-1 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                    <Badge
                      variant="secondary"
                      className="mt-4 bg-[#5454d4]/15 text-[#9c9cff]"
                    >
                      {item.tag}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Wheel Controls & Dot Indicators */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={spinPrev}
            aria-label="Putar roda ke pencapaian sebelumnya"
            className="h-9 rounded-full border-white/20 bg-[#1e1e20] px-4 text-xs font-medium text-white hover:border-[#5454d4] hover:bg-[#5454d4]"
          >
            Prev
          </Button>

          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Pilih pencapaian pada roda"
          >
            {ACHIEVEMENTS.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Pencapaian ${item.number}: ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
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
            onClick={spinNext}
            aria-label="Putar roda ke pencapaian berikutnya"
            className="h-9 rounded-full border-white/20 bg-[#1e1e20] px-4 text-xs font-medium text-white hover:border-[#5454d4] hover:bg-[#5454d4]"
          >
            Next
          </Button>
        </div>

        <p className="mt-2 text-xs font-medium tracking-wider text-white/60">
          {currentItem.number} / {String(total).padStart(2, "0")} —{" "}
          {currentItem.title}
        </p>
      </div>

      {/* Achievement Certificate Lightbox Dialog */}
      <Dialog
        open={selectedAchievement !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedAchievement(null)
        }}
      >
        <DialogContent className="border-white/15 bg-[#1e1e20] text-white sm:max-w-[700px]">
          {selectedAchievement && (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold tracking-wider text-[#8b8bff] uppercase">
                  Achievement {selectedAchievement.number} •{" "}
                  {selectedAchievement.tag}
                </p>
                <DialogTitle className="font-display text-xl font-bold text-white sm:text-2xl">
                  {selectedAchievement.title}
                </DialogTitle>
                <DialogDescription className="text-white/75">
                  {selectedAchievement.description}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#19191b]">
                <img
                  src={selectedAchievement.imageSrc}
                  alt={selectedAchievement.imageAlt}
                  width={840}
                  height={560}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SectionReveal>
  )
}
