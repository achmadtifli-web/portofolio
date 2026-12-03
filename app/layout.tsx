import type { Metadata } from "next"
import { Montserrat, Nunito_Sans, Plus_Jakarta_Sans } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
})

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-brand",
})

export const metadata: Metadata = {
  title: "Achmad Tifli | Portfolio — Sistem Informasi Universitas Hasanuddin",
  description:
    "Portfolio Achmad Tifli — Mahasiswa Sistem Informasi Universitas Hasanuddin yang tertarik pada data, software development, UI/UX, dan teknologi cerdas.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn(
        "dark scroll-smooth antialiased",
        plusJakartaSans.variable,
        nunitoSans.variable,
        montserrat.variable
      )}
    >
      <body className="min-h-screen bg-[#19191b] font-sans text-white selection:bg-[#5454d4] selection:text-white">
        <ThemeProvider defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
