"use client"

import * as React from "react"
import { CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const TARGET_EMAIL = "tifliachmad@gmail.com"
const TARGET_WHATSAPP = "6282396292960"

interface ContactDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [topic, setTopic] = React.useState("Kolaborasi Project")
  const [message, setMessage] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [status, setStatus] = React.useState<"idle" | "submitting" | "sent">(
    "idle"
  )

  const handleReset = () => {
    setName("")
    setEmail("")
    setMessage("")
    setError(null)
    setStatus("idle")
  }

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && status === "sent") {
      handleReset()
    }
    onOpenChange(nextOpen)
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`)
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\nTopik: ${topic}\n\nPesan:\n${message}`
    )
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`
  }

  const buildWhatsappHref = () => {
    const text = encodeURIComponent(
      `Halo Achmad Tifli, saya ${name} (${email}).\nTopik: ${topic}\n\n${message}`
    )
    return `https://wa.me/${TARGET_WHATSAPP}?text=${text}`
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!name.trim()) {
      setError("Masukkan nama Anda terlebih dahulu.")
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Masukkan alamat email yang valid.")
      return
    }
    if (!message.trim() || message.trim().length < 10) {
      setError("Tuliskan pesan minimal 10 karakter.")
      return
    }

    setStatus("submitting")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean
        error?: string
      } | null

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Gagal mengirim pesan ke server email.")
      }

      setStatus("sent")
    } catch (err) {
      setStatus("idle")
      const detail = err instanceof Error ? err.message : ""
      setError(
        detail
          ? `${detail} Anda tetap dapat mengirim langsung via tombol Email atau WhatsApp di bawah.`
          : "Pengiriman otomatis gagal. Anda tetap dapat mengirim langsung via tombol Email atau WhatsApp di bawah."
      )
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="border-white/15 bg-[#1e1e20] text-white sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold text-white">
            Hubungi Achmad Tifli
          </DialogTitle>
          <DialogDescription className="text-white/70">
            Punya ide, kolaborasi project, atau peluang magang di bidang Data
            &amp; Software? Pesan Anda akan dikirim ke {TARGET_EMAIL}.
          </DialogDescription>
        </DialogHeader>

        {status === "sent" ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#5454d4]/20 text-[#5454d4]">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-semibold text-white">
                Pesan Terkirim
              </h3>
              <p className="text-sm text-white/75">
                Terima kasih, {name}. Pesan mengenai{" "}
                <strong className="text-white">{topic}</strong> telah dikirim ke{" "}
                {TARGET_EMAIL}.
              </p>
              <p className="text-xs text-white/50">
                Catatan: Untuk pengiriman pertama kali, cek inbox/spam{" "}
                {TARGET_EMAIL} dan klik link aktivasi FormSubmit sekali saja.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="mt-2 bg-[#5454d4] text-white hover:bg-[#4646c2]"
            >
              Kembali ke Portfolio
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="contact-name" className="text-white/90">
                Nama Anda
              </Label>
              <Input
                id="contact-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
                required
                className="border-white/15 bg-[#19191b] text-white placeholder:text-white/40 focus-visible:border-[#5454d4] focus-visible:ring-[#5454d4]/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-email" className="text-white/90">
                Email
              </Label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                required
                className="border-white/15 bg-[#19191b] text-white placeholder:text-white/40 focus-visible:border-[#5454d4] focus-visible:ring-[#5454d4]/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-topic" className="text-white/90">
                Topik Diskusi
              </Label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="flex h-10 w-full rounded-md border border-white/15 bg-[#19191b] px-3 py-2 text-sm text-white focus-visible:border-[#5454d4] focus-visible:ring-2 focus-visible:ring-[#5454d4]/30 focus-visible:outline-none"
              >
                <option value="Kolaborasi Project">Kolaborasi Project</option>
                <option value="Data Science / Data Analysis">
                  Data Science / Data Analysis
                </option>
                <option value="Software & Web Development">
                  Software &amp; Web Development
                </option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Computer Vision / AI">
                  Computer Vision / AI
                </option>
                <option value="Kesempatan Magang">Kesempatan Magang</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message" className="text-white/90">
                Pesan
              </Label>
              <Textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan detail pesan atau ide Anda..."
                rows={4}
                required
                className="border-white/15 bg-[#19191b] text-white placeholder:text-white/40 focus-visible:border-[#5454d4] focus-visible:ring-[#5454d4]/30"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-md border border-[#f04037]/40 bg-[#f04037]/10 px-3 py-2 text-sm text-[#ff847d]"
              >
                {error}
              </p>
            )}

            <DialogFooter className="flex-col gap-2 pt-2 sm:flex-col">
              <Button
                type="submit"
                disabled={status === "submitting"}
                className="h-11 w-full bg-[#5454d4] text-base font-bold text-white transition-transform hover:bg-[#4646c2] active:scale-[0.98]"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2
                      className="mr-2 size-4 animate-spin"
                      aria-hidden="true"
                    />
                    Mengirim...
                  </>
                ) : (
                  "Kirim Pesan"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
