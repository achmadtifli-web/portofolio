"use client"

import * as React from "react"

import { OrbitalFanDeck } from "@/components/enver/orbital-fan-deck"
import { Reveal3D } from "@/components/motion/reveal-3d"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

const FILTER_OPTIONS: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "Semua Project" },
  { value: "vision", label: "Computer Vision & AI" },
  { value: "software", label: "Software & Database" },
  { value: "uiux", label: "UI/UX Design" },
]

const CARD_THEMES = [
  {
    bg: "bg-[#f3f3f1] text-[#141416] border-black/10",
    num: "text-[#141416]/25",
    badge: "border-black/15 bg-black/5 text-[#141416]",
    cta: "bg-[#141416] text-white hover:bg-[#5454d4]",
  },
  {
    bg: "bg-gradient-to-b from-[#16161a] to-[#0b0b0d] text-white border-white/15",
    num: "text-white/20",
    badge: "border-white/15 bg-white/10 text-white/90",
    cta: "bg-white text-[#141416] hover:bg-[#5454d4] hover:text-white",
  },
  {
    bg: "bg-gradient-to-br from-[#5454d4] to-[#2e2e8f] text-white border-white/20",
    num: "text-white/25",
    badge: "border-white/25 bg-black/20 text-white",
    cta: "bg-white text-[#141416] hover:bg-[#19191b] hover:text-white",
  },
  {
    bg: "bg-gradient-to-br from-[#e2a517] to-[#b57b06] text-[#141416] border-black/10",
    num: "text-black/20",
    badge: "border-black/15 bg-black/10 text-[#141416]",
    cta: "bg-[#141416] text-white hover:bg-[#5454d4]",
  },
] as const

export function ProjectsSection() {
  const [filter, setFilter] = React.useState<ProjectCategory>("all")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null)

  const filteredProjects = React.useMemo(() => {
    if (filter === "all") return PROJECTS
    return PROJECTS.filter((item) => item.category === filter)
  }, [filter])

  const handleFilterChange = (val: string) => {
    setFilter(val as ProjectCategory)
    setActiveIndex(0)
  }

  return (
    <SectionReveal
      id="projects"
      className="relative mx-auto max-w-[1440px] overflow-x-clip px-6 py-16 sm:px-10 lg:px-[120px] lg:py-24"
    >
      <Reveal3D>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
              PORTFOLIO &amp; EXPERIMENTS
            </p>
            <h2 className="font-display mt-2 text-[34px] leading-[1.16] font-bold text-white sm:text-[48px]">
              Project yang sedang saya kembangkan.
            </h2>
          </div>

          <Tabs value={filter} onValueChange={handleFilterChange}>
            <TabsList className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#1e1e20] p-1.5 group-data-horizontal/tabs:h-auto lg:flex-nowrap">
              {FILTER_OPTIONS.map((opt) => (
                <TabsTrigger
                  key={opt.value}
                  value={opt.value}
                  className="h-auto flex-none rounded-lg px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:text-white data-active:bg-[#5454d4] data-active:text-white data-active:shadow-sm sm:text-sm"
                >
                  {opt.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </Reveal3D>

      <OrbitalFanDeck
        items={filteredProjects}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        labelPrefix="Project"
        paused={selectedProject !== null}
        renderCard={(project, { isCenter, bringToCenter }) => {
          const theme =
            CARD_THEMES[(Number(project.number) - 1) % CARD_THEMES.length]
          return (
            <div
              className={cn(
                "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border p-6 shadow-[0_26px_65px_rgba(0,0,0,0.55)] transition-shadow duration-300",
                theme.bg,
                isCenter && "ring-2 ring-[#5454d4]/60"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <Badge
                  variant="outline"
                  className={cn("text-[11px] font-semibold", theme.badge)}
                >
                  {project.categoryLabel}
                </Badge>
                <span
                  className={cn(
                    "font-display text-4xl leading-none font-extrabold",
                    theme.num
                  )}
                >
                  {project.number}
                </span>
              </div>

              <div className="my-auto py-4">
                <h3 className="font-display text-2xl leading-[1.15] font-extrabold tracking-tight uppercase sm:text-[26px]">
                  {project.title}
                </h3>
              </div>

              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (isCenter) {
                      setSelectedProject(project)
                    } else {
                      bringToCenter()
                    }
                  }}
                  className={cn(
                    "inline-flex h-10 w-full items-center justify-center rounded-xl px-4 text-xs font-bold tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none",
                    theme.cta
                  )}
                >
                  Lihat detail project
                </button>
              </div>
            </div>
          )
        }}
      />

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      >
        <DialogContent className="border-white/15 bg-[#1e1e20] text-white sm:max-w-[520px]">
          {selectedProject && (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold tracking-wider text-[#8b8bff] uppercase">
                  Project {selectedProject.number} •{" "}
                  {selectedProject.categoryLabel}
                </p>
                <DialogTitle className="font-display text-2xl font-bold text-white">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="pt-2 text-base leading-relaxed text-white/75">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-[#5454d4]/20 text-[#b4b4ff]"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SectionReveal>
  )
}
