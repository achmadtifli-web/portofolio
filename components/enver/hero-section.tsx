"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Tilt3D } from "@/components/motion/reveal-3d"
import { Button } from "@/components/ui/button"
import { ACHIEVEMENTS, PROJECTS } from "@/lib/portfolio-data"

interface HeroSectionProps {
  onOpenContact: () => void
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1440px] px-6 pt-8 pb-20 sm:px-10 lg:px-[120px] lg:pt-14 lg:pb-28"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Left Copy Column with Staggered 3D Entrance */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09 } },
          }}
          className="relative z-10 flex flex-col items-start lg:col-span-6"
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="text-sm font-semibold tracking-[0.14em] text-[#8b8bff] uppercase"
          >
            Information Systems Student — Universitas Hasanuddin
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 28, rotateX: 12 },
              show: {
                opacity: 1,
                y: 0,
                rotateX: 0,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            style={{ transformPerspective: 1000 }}
            className="font-display mt-3 text-[42px] leading-[1.08] font-bold tracking-[-0.02em] text-white sm:text-[62px] lg:text-[74px] lg:leading-[80px]"
          >
            Hi, I&apos;m <span className="text-[#5454d4]">Achmad Tifli.</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="mt-6 max-w-[536px] text-[17px] leading-[1.85] tracking-[-0.02em] text-white/70 sm:text-[20px] sm:leading-[36px]"
          >
            Mahasiswa Sistem Informasi Universitas Hasanuddin yang tertarik pada
            data, software development, UI/UX, dan teknologi cerdas.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 22 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              render={<a href="#about" />}
              nativeButton={false}
              className="inline-flex h-[56px] items-center rounded-[4px] bg-[#5454d4] px-7 text-[17px] font-bold text-white shadow-[0_14px_34px_rgba(84,84,212,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4646c2] hover:shadow-[0_18px_42px_rgba(84,84,212,0.5)] sm:text-[18px]"
            >
              <span>Explore My Portfolio</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onOpenContact}
              className="h-[56px] rounded-[4px] border-white/30 bg-transparent px-7 text-[17px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10"
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Quick Info from Legacy Flow */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="mt-12 grid w-full max-w-[440px] grid-cols-3 gap-6 border-t border-white/10 pt-7"
          >
            <div>
              <strong className="font-display block text-2xl font-bold text-white sm:text-3xl">
                01
              </strong>
              <span className="text-sm text-white/65">Student</span>
            </div>
            <div>
              <strong className="font-display block text-2xl font-bold text-white sm:text-3xl">
                {String(PROJECTS.length).padStart(2, "0")}
              </strong>
              <span className="text-sm text-white/65">Projects</span>
            </div>
            <div>
              <strong className="font-display block text-2xl font-bold text-white sm:text-3xl">
                {String(ACHIEVEMENTS.length).padStart(2, "0")}
              </strong>
              <span className="text-sm text-white/65">Achievements</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right 3D Interactive Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: -14 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1200 }}
          className="relative flex flex-col items-center justify-center lg:col-span-6"
        >
          <Tilt3D
            maxTilt={12}
            scaleOnHover={1.03}
            glare={false}
            className="relative mx-auto flex h-[380px] w-full max-w-[480px] items-center justify-center sm:h-[480px] sm:max-w-[540px] lg:h-[540px]"
          >
            {/* Floating Decorative Elements with Independent 3D Drift */}
            <motion.img
              src="/assets/zigzag.svg"
              alt=""
              width={95}
              height={28}
              aria-hidden="true"
              animate={{ y: [-6, 6], rotate: [-4, 4] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              style={{ transform: "translateZ(65px)" }}
              className="pointer-events-none absolute top-4 left-2 w-16 opacity-90 sm:top-6 sm:left-0 sm:w-[95px]"
            />

            <motion.div
              aria-hidden="true"
              animate={{ y: [5, -7], rotate: [0, 8] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              style={{ transform: "translateZ(50px)" }}
              className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-2"
            >
              <img
                src="/assets/circles-1.svg"
                alt=""
                width={40}
                height={40}
                className="size-8 sm:size-10"
              />
              <img
                src="/assets/circles-2.svg"
                alt=""
                width={40}
                height={40}
                className="-mt-5 ml-3 size-8 sm:size-10"
              />
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ y: [-5, 7], rotate: [-28, -20] }}
              transition={{
                duration: 5.8,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              style={{ transform: "translateZ(60px)" }}
              className="pointer-events-none absolute bottom-10 left-0 sm:bottom-14 sm:-left-4"
            >
              <img
                src="/assets/polygon-1.svg"
                alt=""
                width={64}
                height={64}
                className="size-12 sm:size-16"
              />
              <img
                src="/assets/polygon-2.svg"
                alt=""
                width={64}
                height={64}
                className="-mt-9 ml-2 size-12 sm:-mt-11 sm:size-16"
              />
            </motion.div>

            <motion.img
              src="/assets/add.svg"
              alt=""
              width={50}
              height={50}
              aria-hidden="true"
              animate={{ rotate: [0, 90], scale: [1, 1.08] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              style={{ transform: "translateZ(75px)" }}
              className="pointer-events-none absolute right-2 bottom-10 size-9 sm:right-0 sm:bottom-14 sm:size-[50px]"
            />

            {/* Back Wireframe 3D Card */}
            <div
              aria-hidden="true"
              style={{
                transform: "translateZ(-28px) rotate(23.64deg)",
              }}
              className="hero-float-3d pointer-events-none absolute h-[250px] w-[250px] rounded-[22px] border-2 border-white/90 sm:h-[330px] sm:w-[330px] lg:h-[365px] lg:w-[365px]"
            />

            {/* Middle Indigo 3D Card */}
            <div
              aria-hidden="true"
              style={{
                transform:
                  "translateZ(8px) rotate(23.64deg) translate(14px, 26px)",
              }}
              className="pointer-events-none absolute h-[250px] w-[250px] overflow-hidden rounded-[22px] border-4 border-white bg-[#5454d4] shadow-[0_28px_60px_rgba(0,0,0,0.45)] sm:h-[330px] sm:w-[330px] lg:h-[365px] lg:w-[365px]"
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-28deg, transparent, transparent 18px, rgba(255,255,255,0.5) 18px, rgba(255,255,255,0.5) 20px)",
                }}
              />
            </div>

            {/* Front Hero Portrait Layer (Your Uploaded Photo) */}
            <div
              style={{
                transform: "translateZ(58px)",
                maskImage:
                  "linear-gradient(to bottom, black 86%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 86%, transparent 100%)",
              }}
              className="pointer-events-none relative z-20 flex h-[380px] w-[320px] items-end justify-center sm:h-[490px] sm:w-[410px] lg:h-[550px] lg:w-[460px]"
            >
              <img
                src="/assets/hero-portrait.png"
                alt="Achmad Tifli"
                width={768}
                height={1024}
                fetchPriority="high"
                className="h-full w-full origin-bottom -translate-x-5 translate-y-4 scale-[1.68] object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.6)] sm:-translate-x-7 sm:scale-[1.78] lg:-translate-x-8 lg:scale-[1.85]"
              />
            </div>

            {/* Location Caption */}
            <div
              style={{ transform: "translateZ(72px)" }}
              className="absolute bottom-2 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#1e1e20]/90 px-4 py-2 text-center shadow-lg backdrop-blur-md"
            >
              <span className="block text-sm font-semibold text-white">
                Universitas Hasanuddin
              </span>
              <small className="block text-xs text-white/65">
                Makassar, Indonesia
              </small>
            </div>
          </Tilt3D>
        </motion.div>
      </div>
    </section>
  )
}
