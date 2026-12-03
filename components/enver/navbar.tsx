"use client"

import * as React from "react"
import { Menu } from "lucide-react"
import { motion, useScroll, useSpring } from "motion/react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const

interface NavbarProps {
  onOpenContact: () => void
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [activeHref, setActiveHref] = React.useState<string>("#home")
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    const sectionIds = ["home", "about", "projects", "achievements", "contact"]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#19191b]/85 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-[120px]">
        <a
          href="#home"
          className="flex items-center gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
        >
          <img
            src="/legacy-assets/unhas-logo.png"
            alt="Logo Universitas Hasanuddin"
            width={40}
            height={40}
            className="size-9 rounded-full object-contain sm:size-10"
          />
          <span className="font-brand text-[22px] leading-none font-bold tracking-tight text-white sm:text-[24px]">
            Achmad Tifli
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={cn(
                  "relative rounded-sm py-2 text-[17px] tracking-[-0.02em] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none",
                  isActive
                    ? "font-semibold text-white"
                    : "font-normal text-white/70 hover:text-white"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#5454d4]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onOpenContact}
            className="hidden h-11 min-w-[145px] rounded-[5px] border-white bg-transparent text-[15px] font-normal tracking-[-0.02em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5454d4] hover:bg-[#5454d4] hover:text-white md:inline-flex"
          >
            Contact Me
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Buka menu navigasi"
                  className="size-11 text-white hover:bg-white/10 md:hidden"
                />
              }
            >
              <Menu className="size-6" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-white/10 bg-[#19191b] text-white"
            >
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2.5 text-left text-white">
                  <img
                    src="/legacy-assets/unhas-logo.png"
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 rounded-full object-contain"
                  />
                  <span className="font-brand text-xl font-bold">
                    Achmad Tifli
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile Navigation"
                className="mt-8 flex flex-col gap-2"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeHref === item.href
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setActiveHref(item.href)
                        setMobileOpen(false)
                      }}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-md px-3 text-lg transition-colors",
                        isActive
                          ? "bg-[#5454d4]/15 font-semibold text-[#5454d4]"
                          : "text-white/80 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {item.label}
                    </a>
                  )
                })}
                <Button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenContact()
                  }}
                  className="mt-4 h-12 w-full rounded-[5px] bg-[#5454d4] text-base font-bold text-white hover:bg-[#4646c2]"
                >
                  Contact Me
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#5454d4] via-[#8b8bff] to-[#fba81c]"
      />
    </header>
  )
}
