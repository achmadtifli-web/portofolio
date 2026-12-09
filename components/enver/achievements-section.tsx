"use client"

import * as React from "react"
import { ZoomIn } from "lucide-react"

import { OrbitalFanDeck } from "@/components/enver/orbital-fan-deck"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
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

export function AchievementsSection() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [selectedAchievement, setSelectedAchievement] =
    React.useState<AchievementItem | null>(null)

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

      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
          ACHIEVEMENTS (01–10)
        </p>
        <h2 className="font-display mt-2 text-[34px] leading-[1.16] font-bold text-white sm:text-[48px]">
          Beberapa pencapaian.
        </h2>
      </div>

      <OrbitalFanDeck
        items={ACHIEVEMENTS}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        labelPrefix="Pencapaian"
        paused={selectedAchievement !== null}
        cardSizeClassName="h-[340px] w-[245px] sm:h-[380px] sm:w-[275px]"
        renderCard={(item, { isCenter, bringToCenter }) => (
          <Card
            className={cn(
              "group flex h-full w-full flex-col overflow-hidden rounded-[22px] border bg-[#1e1e20] p-0 shadow-[0_26px_65px_rgba(0,0,0,0.55)] transition-all duration-300",
              isCenter
                ? "border-[#5454d4]/70 ring-2 ring-[#5454d4]/50"
                : "border-white/10 brightness-75 hover:brightness-95"
            )}
          >
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#19191b]">
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                width={360}
                height={225}
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-md bg-[#5454d4] px-2.5 py-1 text-xs font-bold text-white shadow">
                {item.number}
              </span>
            </div>

            <CardContent className="flex flex-1 flex-col justify-between p-5">
              <div>
                <Badge
                  variant="secondary"
                  className="mb-2 max-w-full truncate bg-[#5454d4]/15 text-[11px] text-[#9c9cff]"
                >
                  {item.tag}
                </Badge>
                <h4 className="line-clamp-2 text-base leading-snug font-bold text-white sm:text-lg">
                  {item.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  if (isCenter) {
                    setSelectedAchievement(item)
                  } else {
                    bringToCenter()
                  }
                }}
                className="mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#19191b] px-3 text-xs font-semibold text-white transition-colors hover:border-[#5454d4] hover:bg-[#5454d4] focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
              >
                <ZoomIn className="size-3.5" aria-hidden="true" />
                Lihat Bukti
              </button>
            </CardContent>
          </Card>
        )}
      />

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
