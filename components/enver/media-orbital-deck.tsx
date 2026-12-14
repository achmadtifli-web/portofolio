"use client"

import * as React from "react"
import { ZoomIn } from "lucide-react"

import {
  OrbitalFanDeck,
  type OrbitalDeckItem,
} from "@/components/enver/orbital-fan-deck"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export interface MediaDeckItem extends OrbitalDeckItem {
  description: string
  tag: string
  imageSrc: string
  imageAlt: string
}

interface MediaOrbitalDeckProps<T extends MediaDeckItem> {
  items: T[]
  labelPrefix: string
  dialogPrefix: string
  imageClassName?: string
}

/**
 * Shared Orbital Arc Fan card deck + proof lightbox dialog for media-backed
 * showcases (Achievements and Organization Experience).
 */
export function MediaOrbitalDeck<T extends MediaDeckItem>({
  items,
  labelPrefix,
  dialogPrefix,
  imageClassName,
}: MediaOrbitalDeckProps<T>) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [selectedItem, setSelectedItem] = React.useState<T | null>(null)

  return (
    <>
      <OrbitalFanDeck
        items={items}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        labelPrefix={labelPrefix}
        paused={selectedItem !== null}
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
                className={cn(
                  "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                  imageClassName
                )}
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
                    setSelectedItem(item)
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
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null)
        }}
      >
        <DialogContent className="border-white/15 bg-[#1e1e20] text-white sm:max-w-[700px]">
          {selectedItem && (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold tracking-wider text-[#8b8bff] uppercase">
                  {dialogPrefix} {selectedItem.number} • {selectedItem.tag}
                </p>
                <DialogTitle className="font-display text-xl font-bold text-white sm:text-2xl">
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="text-white/75">
                  {selectedItem.description}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#19191b]">
                <img
                  src={selectedItem.imageSrc}
                  alt={selectedItem.imageAlt}
                  width={840}
                  height={560}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
