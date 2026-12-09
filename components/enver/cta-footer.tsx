"use client"

import * as React from "react"
import { MessageCircle } from "lucide-react"

import { Reveal3D, Tilt3D } from "@/components/motion/reveal-3d"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CONTACT_CHANNELS } from "@/lib/portfolio-data"

interface CtaAndFooterProps {
  onOpenContact: () => void
}

export function CtaAndFooter({ onOpenContact }: CtaAndFooterProps) {
  return (
    <>
      {/* Quote & Direction + Collaboration CTA */}
      <SectionReveal
        id="contact"
        className="relative z-10 w-full bg-[#1e1e20]/50 py-20 lg:py-28"
      >
        <img
          src="/assets/add.svg"
          alt=""
          width={42}
          height={42}
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-10 hidden size-[42px] opacity-80 lg:block lg:right-[140px]"
        />

        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[120px]">
          <Reveal3D>
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Tilt3D maxTilt={7} scaleOnHover={1.02}>
                  <div className="overflow-hidden rounded-[16px] border border-white/15 bg-[#19191b] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                    <img
                      src="/legacy-assets/achmad-tifli-camera.jpeg"
                      alt="Achmad Tifli sedang menggunakan kamera"
                      width={600}
                      height={450}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[12px] object-cover"
                    />
                  </div>
                </Tilt3D>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
                  MY DIRECTION &amp; COLLABORATION
                </p>
                <h2 className="font-display text-[30px] leading-[1.22] font-bold text-white sm:text-[40px]">
                  &ldquo;Terus berkembang, membuat karya, dan memberi dampak
                  melalui teknologi.&rdquo;
                </h2>
                <p className="text-[17px] leading-[1.8] text-white/75">
                  Saat ini saya terus memperkuat kemampuan di bidang Sistem
                  Informasi untuk menuju karier sebagai Data Analyst atau
                  Software Engineer. Saya terbuka untuk diskusi ide baru,
                  kolaborasi project, maupun kesempatan magang.
                </p>
                <div className="pt-2">
                  <Button
                    type="button"
                    onClick={onOpenContact}
                    className="h-[56px] rounded-[5px] bg-[#5454d4] px-8 text-[18px] font-bold text-white shadow-[0_14px_34px_rgba(84,84,212,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4646c2] hover:shadow-[0_18px_42px_rgba(84,84,212,0.5)]"
                  >
                    <MessageCircle className="mr-2 size-5" aria-hidden="true" />
                    Kirim Pesan Langsung
                  </Button>
                </div>
              </div>
            </div>
          </Reveal3D>

          {/* Real Contact Channels Grid */}
          <Reveal3D delayMs={100} className="mt-16">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8b8bff] uppercase">
              GET IN TOUCH
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              Mari terhubung melalui platform berikut.
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {CONTACT_CHANNELS.map((channel) => (
                <Tilt3D key={channel.id} maxTilt={8} scaleOnHover={1.03}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
                  >
                    <Card className="h-full border border-white/10 bg-[#19191b] transition-colors duration-200 hover:border-[#5454d4]/70">
                      <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
                        <div className="flex items-center justify-between">
                          <span className="flex size-11 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                            <img
                              src={channel.logoSrc}
                              alt={`Logo ${channel.label}`}
                              width={36}
                              height={36}
                              loading="lazy"
                              className="size-full rounded-lg object-contain"
                            />
                          </span>
                        </div>
                        <div className="min-w-0">
                          <span className="block text-[11px] font-semibold tracking-wider text-white/55 uppercase">
                            {channel.label}
                          </span>
                          <strong className="mt-0.5 block truncate text-sm font-semibold text-white">
                            {channel.value}
                          </strong>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </Tilt3D>
              ))}
            </div>
          </Reveal3D>
        </div>
      </SectionReveal>

      {/* Footer */}
      <footer className="relative z-10 mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[120px]">
        <Separator className="mb-10 bg-white/10" />
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a
            href="#home"
            className="flex items-center gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-[#5454d4] focus-visible:outline-none"
          >
            <img
              src="/legacy-assets/unhas-logo.png"
              alt="Logo Universitas Hasanuddin"
              width={36}
              height={36}
              loading="lazy"
              className="size-9 rounded-full object-contain"
            />
            <span className="font-brand text-xl font-bold text-white">
              Achmad Tifli
            </span>
          </a>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/70"
          >
            <a href="#home" className="hover:text-white">
              Home
            </a>
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#achievements" className="hover:text-white">
              Achievements
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>

          <p className="text-center text-sm text-white/65 md:text-right">
            © 2026 Achmad Tifli. Built with Next.js, Tailwind CSS &amp;
            shadcn/ui.
          </p>
        </div>
      </footer>
    </>
  )
}
