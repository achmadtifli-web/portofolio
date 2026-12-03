"use client"

import * as React from "react"

import { AboutSection } from "@/components/enver/about-section"
import { AchievementsSection } from "@/components/enver/achievements-section"
import { ContactDialog } from "@/components/enver/contact-dialog"
import { CtaAndFooter } from "@/components/enver/cta-footer"
import { DiagonalBgCollage } from "@/components/enver/diagonal-bg-collage"
import { HeroSection } from "@/components/enver/hero-section"
import { Navbar } from "@/components/enver/navbar"
import { ProjectsSection } from "@/components/enver/projects-section"
import { MotionProvider } from "@/components/motion/section-reveal"

export default function Page() {
  const [contactOpen, setContactOpen] = React.useState(false)

  return (
    <MotionProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#19191b] text-white">
        <DiagonalBgCollage />

        {/* Ambient Radial Glows matching Figma aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-80 h-[900px] w-[500px] -rotate-[54deg] rounded-[233px] bg-gradient-to-b from-[#5454d4]/25 to-[#5454d4]/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-180px] h-[1100px] w-[460px] rotate-[65deg] rounded-[233px] bg-gradient-to-b from-[#fba81c]/12 to-[#e05688]/6 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[1850px] -left-72 h-[520px] w-[460px] -rotate-[54deg] rounded-[233px] bg-gradient-to-b from-[#5454d4]/20 to-[#5454d4]/8 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[3200px] right-[-120px] h-[650px] w-[580px] -rotate-[125deg] rounded-[233px] bg-gradient-to-b from-[#5454d4]/20 to-[#5454d4]/8 blur-[150px]"
      />

      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main className="relative z-10">
        <HeroSection onOpenContact={() => setContactOpen(true)} />
        <AboutSection />
        <ProjectsSection />
        <AchievementsSection />
      </main>

      <CtaAndFooter onOpenContact={() => setContactOpen(true)} />

      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      </div>
    </MotionProvider>
  )
}
