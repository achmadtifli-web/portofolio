"use client"

import * as React from "react"

import { MediaOrbitalDeck } from "@/components/enver/media-orbital-deck"
import { SectionReveal } from "@/components/motion/section-reveal"
import { ACHIEVEMENTS } from "@/lib/portfolio-data"

export function AchievementsSection() {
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
          ACHIEVEMENTS (01–{String(ACHIEVEMENTS.length).padStart(2, "0")})
        </p>
        <h2 className="font-display mt-2 text-[34px] leading-[1.16] font-bold text-white sm:text-[48px]">
          Beberapa pencapaian.
        </h2>
      </div>

      <MediaOrbitalDeck
        items={ACHIEVEMENTS}
        labelPrefix="Pencapaian"
        dialogPrefix="Achievement"
      />
    </SectionReveal>
  )
}
