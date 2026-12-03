"use client"

import * as React from "react"
import { ZoomIn } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import {
  Reveal3D,
  Stagger3DGrid,
  Stagger3DItem,
  Tilt3D,
} from "@/components/motion/reveal-3d"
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  EDUCATION,
  NON_TECHNICAL_SKILLS,
  ORGANIZATIONS,
  type OrganizationItem,
  TECHNICAL_SKILLS,
} from "@/lib/portfolio-data"

const ABOUT_PHOTOS = [
  { src: "/about/about-1.jpg", alt: "Achmad Tifli mengenakan almamater Unhas" },
  { src: "/about/about-2.jpg", alt: "Achmad Tifli dengan jaket Information Systems" },
  { src: "/about/about-3.jpg", alt: "Achmad Tifli di kafe" },
] as const

export function AboutSection() {
  const [selectedOrg, setSelectedOrg] = React.useState<OrganizationItem | null>(
    null
  )
  const [aboutPhotoIdx, setAboutPhotoIdx] = React.useState(0)
  const [skillTab, setSkillTab] = React.useState<"technical" | "soft">(
    "technical"
  )
  const [autoSwitchSkills] = React.useState(true)
  const [skillsHovered, setSkillsHovered] = React.useState(false)
  const prefersReducedMotion = useReducedMotion()

  React.useEffect(() => {
    if (prefersReducedMotion) return
    const timer = window.setInterval(() => {
      setAboutPhotoIdx((prev) => (prev + 1) % ABOUT_PHOTOS.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [prefersReducedMotion])

  React.useEffect(() => {
    if (!autoSwitchSkills || skillsHovered || prefersReducedMotion) {
      return
    }
    const timer = window.setInterval(() => {
      setSkillTab((prev) => (prev === "technical" ? "soft" : "technical"))
    }, 5000)
    return () => window.clearInterval(timer)
  }, [autoSwitchSkills, skillsHovered, prefersReducedMotion])

  return (
    <SectionReveal
      id="about"
      className="relative mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[120px] lg:py-24"
    >
      {/* What I Do & Profile Split */}
      <Reveal3D>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Tilt3D maxTilt={7} scaleOnHover={1.02}>
              <div className="relative overflow-hidden rounded-[16px] border border-white/15 bg-[#1e1e20] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#19191b]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={ABOUT_PHOTOS[aboutPhotoIdx].src}
                      src={ABOUT_PHOTOS[aboutPhotoIdx].src}
                      alt={ABOUT_PHOTOS[aboutPhotoIdx].alt}
                      width={600}
                      height={750}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <span className="text-sm font-semibold text-white">
                    Achmad Tifli
                  </span>
                  <div className="flex items-center gap-1.5">
                    {ABOUT_PHOTOS.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setAboutPhotoIdx(idx)}
                        aria-label={`Tampilkan foto ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === aboutPhotoIdx
                            ? "w-5 bg-[#5454d4]"
                            : "w-2 bg-white/25 hover:bg-white/55"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#8b8bff]">
                    SI Unhas &apos;25
                  </span>
                </div>
              </div>
            </Tilt3D>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
                ABOUT ME &amp; WHAT I DO
              </p>
              <h2 className="font-display mt-2 text-[34px] leading-[1.18] font-bold text-white sm:text-[46px]">
                Building, learning, and creating with technology.
              </h2>
            </div>

            <p className="text-[17px] leading-[1.8] text-white/75">
              Saya sedang menempuh pendidikan di Program Studi S1 Sistem
              Informasi Universitas Hasanuddin. Saya menikmati proses membuat
              project, mempelajari teknologi baru, dan mengubah ide menjadi
              sesuatu yang bisa digunakan.
            </p>
            <p className="text-[17px] leading-[1.8] text-white/75">
              Bidang yang ingin saya kembangkan lebih jauh adalah Data Science,
              Data Analysis, Software Engineering, serta teknologi seperti AI,
              Cloud, dan IoT.
            </p>

            {/* Key Facts */}
            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
              {[
                { label: "Nama", value: "Achmad Tifli" },
                { label: "Kampus", value: "Univ. Hasanuddin" },
                { label: "Program", value: "Sistem Informasi" },
                { label: "Focus", value: "Data & Software" },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-white/10 bg-[#1e1e20]/80 p-3.5"
                >
                  <span className="block text-xs text-white/55">
                    {fact.label}
                  </span>
                  <strong className="mt-1 block text-sm font-semibold text-white">
                    {fact.value}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal3D>

      {/* Education */}
      <div className="mt-20">
        <Reveal3D>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
            EDUCATION
          </p>
          <h3 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            Riwayat pendidikan.
          </h3>
        </Reveal3D>

        <Stagger3DGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EDUCATION.map((edu) => (
            <Stagger3DItem key={edu.institution} className="h-full">
              <Tilt3D maxTilt={7} scaleOnHover={1.03} className="h-full">
                <Card className="h-full border border-white/10 bg-[#1e1e20] text-white transition-colors hover:border-[#5454d4]/60">
                  <CardContent className="p-6">
                    <span className="inline-block rounded-md bg-[#5454d4]/15 px-3 py-1 text-xs font-semibold text-[#9c9cff]">
                      {edu.period}
                    </span>
                    <h4 className="mt-4 text-lg font-bold text-white">
                      {edu.institution}
                    </h4>
                    <p className="mt-1.5 text-sm text-white/70">{edu.detail}</p>
                    {edu.subdetail && (
                      <p className="mt-1 text-sm text-white/55">
                        {edu.subdetail}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Tilt3D>
            </Stagger3DItem>
          ))}
        </Stagger3DGrid>
      </div>

      {/* Skills */}
      <div
        className="mt-20"
        onMouseEnter={() => setSkillsHovered(true)}
        onMouseLeave={() => setSkillsHovered(false)}
      >
      

        <Tabs
          value={skillTab}
          onValueChange={(val) => setSkillTab(val as "technical" | "soft")}
          className="mt-8"
        >
          <TabsList className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#1e1e20] p-1.5 group-data-horizontal/tabs:h-auto">
            <TabsTrigger
              value="technical"
              className="h-auto flex-none rounded-lg px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white data-active:bg-[#5454d4] data-active:text-white data-active:shadow-sm"
            >
              Technical Skills 
            </TabsTrigger>
            <TabsTrigger
              value="soft"
              className="h-auto flex-none rounded-lg px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white data-active:bg-[#5454d4] data-active:text-white data-active:shadow-sm"
            >
              Non-Technical
            </TabsTrigger>
          </TabsList>

          {/* Grid overlap locks container height to the taller tab so switching never shifts the page */}
          <div className="mt-6 grid items-start">
            <motion.div
              aria-hidden={skillTab !== "technical"}
              initial={false}
              animate={{
                opacity: skillTab === "technical" ? 1 : 0,
                y: skillTab === "technical" ? 0 : -14,
                scale: skillTab === "technical" ? 1 : 0.98,
              }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className={
                skillTab === "technical"
                  ? "col-start-1 row-start-1"
                  : "pointer-events-none col-start-1 row-start-1 select-none"
              }
            >
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {TECHNICAL_SKILLS.map((skill) => (
                  <Tilt3D key={skill.name} maxTilt={8} scaleOnHover={1.03}>
                    <Card className="border border-white/10 bg-[#1e1e20]/90 transition-colors hover:border-[#5454d4]/60">
                      <CardContent className="flex items-center gap-3.5 p-4">
                        {skill.logoSrc ? (
                          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm">
                            <img
                              src={skill.logoSrc}
                              alt={`Logo ${skill.name}`}
                              width={36}
                              height={36}
                              loading="lazy"
                              className="size-full object-contain"
                            />
                          </span>
                        ) : (
                          <span
                            className={`flex size-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${skill.accent} text-xs font-bold text-white shadow-sm`}
                          >
                            {skill.badge}
                          </span>
                        )}
                        <div className="min-w-0">
                          <strong className="block truncate text-sm font-semibold text-white">
                            {skill.name}
                          </strong>
                          <span className="block truncate text-xs text-white/60">
                            {skill.category}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Tilt3D>
                ))}
              </div>
            </motion.div>

            <motion.div
              aria-hidden={skillTab !== "soft"}
              initial={false}
              animate={{
                opacity: skillTab === "soft" ? 1 : 0,
                y: skillTab === "soft" ? 0 : 14,
                scale: skillTab === "soft" ? 1 : 0.98,
              }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className={
                skillTab === "soft"
                  ? "col-start-1 row-start-1"
                  : "pointer-events-none col-start-1 row-start-1 select-none"
              }
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {NON_TECHNICAL_SKILLS.map((skill) => (
                  <Tilt3D key={skill.name} maxTilt={8} scaleOnHover={1.03}>
                    <Card className="border border-white/10 bg-[#1e1e20]/90 transition-colors hover:border-[#5454d4]/60">
                      <CardContent className="flex items-center gap-3.5 p-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-sm">
                          <img
                            src={skill.logoSrc}
                            alt={`Logo ${skill.name}`}
                            width={38}
                            height={38}
                            loading="lazy"
                            className="size-full object-contain"
                          />
                        </span>
                        <div>
                          <strong className="block text-sm font-semibold text-white">
                            {skill.name}
                          </strong>
                          <span className="block text-xs text-white/60">
                            {skill.category}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Tilt3D>
                ))}
              </div>
            </motion.div>
          </div>
        </Tabs>
      </div>

      {/* Organization Experience */}
      <div className="mt-20">
        <Reveal3D>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
            ORGANIZATION EXPERIENCE
          </p>
          <h3 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            Pengalaman organisasi.
          </h3>
        </Reveal3D>

        <Stagger3DGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ORGANIZATIONS.map((org) => (
            <Stagger3DItem key={org.number} className="h-full">
              <Tilt3D maxTilt={8} scaleOnHover={1.03} className="h-full">
                <Card className="group h-full overflow-hidden border border-white/10 bg-[#1e1e20] p-0 transition-colors hover:border-[#5454d4]/60">
                  <button
                    type="button"
                    onClick={() => setSelectedOrg(org)}
                    aria-label={`Lihat dokumentasi ${org.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#19191b] text-left focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
                  >
                    <img
                      src={org.imageSrc}
                      alt={org.imageAlt}
                      width={480}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-[#19191b]/85 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      {org.number}
                    </span>
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#19191b]/85 px-2.5 py-1 text-xs font-medium text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <ZoomIn className="size-3.5" aria-hidden="true" />
                      Lihat Bukti
                    </span>
                  </button>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold text-white">
                      {org.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {org.description}
                    </p>
                    <Badge
                      variant="secondary"
                      className="mt-4 bg-[#5454d4]/15 text-[#9c9cff] hover:bg-[#5454d4]/25"
                    >
                      {org.tag}
                    </Badge>
                  </CardContent>
                </Card>
              </Tilt3D>
            </Stagger3DItem>
          ))}
        </Stagger3DGrid>
      </div>

      {/* Organization Proof Dialog */}
      <Dialog
        open={selectedOrg !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedOrg(null)
        }}
      >
        <DialogContent className="border-white/15 bg-[#1e1e20] text-white sm:max-w-[680px]">
          {selectedOrg && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl font-bold text-white">
                  {selectedOrg.title}
                </DialogTitle>
                <DialogDescription className="text-white/75">
                  {selectedOrg.description}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#19191b]">
                <img
                  src={selectedOrg.imageSrc}
                  alt={selectedOrg.imageAlt}
                  width={800}
                  height={520}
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
