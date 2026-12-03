"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Reveal3D, Tilt3D } from "@/components/motion/reveal-3d"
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

export function ProjectsSection() {
  const [filter, setFilter] = React.useState<ProjectCategory>("all")
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null)

  const filteredProjects = React.useMemo(() => {
    if (filter === "all") return PROJECTS
    return PROJECTS.filter((item) => item.category === filter)
  }, [filter])

  return (
    <SectionReveal
      id="projects"
      className="relative mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[120px] lg:py-24"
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

          <Tabs
            value={filter}
            onValueChange={(val) => setFilter(val as ProjectCategory)}
          >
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

      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.number}
              layout
              initial={{ opacity: 0, y: 28, rotateX: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: -8 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformPerspective: 1000 }}
              className="h-full"
            >
              <Tilt3D maxTilt={9} scaleOnHover={1.03} className="h-full">
                <Card
                  className={cn(
                    "group h-full border bg-[#1e1e20] transition-colors duration-300 hover:border-[#5454d4]/70",
                    project.featured
                      ? "border-[#5454d4]/50 shadow-[0_20px_50px_rgba(84,84,212,0.16)]"
                      : "border-white/10"
                  )}
                >
                  <CardContent className="preserve-3d flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          style={{ transform: "translateZ(20px)" }}
                          className="font-display text-2xl font-extrabold text-[#5454d4]"
                        >
                          {project.number}
                        </span>
                        <Badge
                          variant="outline"
                          className="border-white/15 bg-[#19191b] text-xs text-white/80"
                        >
                          {project.categoryLabel}
                        </Badge>
                      </div>

                      <h3
                        style={{ transform: "translateZ(16px)" }}
                        className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-[#9c9cff]"
                      >
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-white/70">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-[#19191b] px-2.5 py-1 text-xs text-white/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#8b8bff] transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
                      >
                        Lihat detail project
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </Tilt3D>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Dialog */}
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
