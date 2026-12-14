# Portofolio — Achmad Tifli

Website portofolio pribadi **Achmad Tifli** (Mahasiswa S1 Sistem Informasi, Universitas Hasanuddin) yang dibangun menggunakan **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, dan **Motion**.

Aplikasi ini menampilkan profil, riwayat pendidikan, keahlian teknis & non-teknis, pengalaman organisasi, daftar project, pencapaian, serta formulir kontak terintegrasi API Route.

---

## Fitur Utama

- **Background Kolase 3D Interaktif (`DiagonalBgCollage`)** — Lapisan foto pencapaian dan organisasi dengan perspektif 3D yang bergerak otomatis per baris, merespons pergerakan kursor (tilt & spotlight glow), serta efek parallax saat scroll.
- **Hero & Statistik Dinamis (`HeroSection`)** — Panggung 3D interaktif (`Tilt3D`) untuk potret profil serta penghitung otomatis jumlah **Projects** dan **Achievements** dari sumber data terpusat.
- **Profil, Pendidikan & Skills (`AboutSection`)**
  - Carousel foto profil otomatis setiap 3 detik.
  - Tab **Technical Skills** (16 tools & teknologi) dan **Non-Technical** (4 soft skills) yang berganti otomatis setiap 5 detik tanpa *layout shift* (berhenti saat hover/fokus).
- **Orbital Arc Fan Deck (`OrbitalFanDeck` & `MediaOrbitalDeck`)**
  - Dek kartu melingkar interaktif dengan auto-orbit, drag/swipe gesture, navigasi Prev/Next, dan indikator titik.
  - **Projects (11 project):** Dilengkapi filter kategori (`Semua Project`, `Computer Vision & AI`, `Software & Database`, `UI/UX Design`) dan modal detail + tag teknologi.
  - **Achievements (10 pencapaian) & Organization Experience (4 organisasi):** Menampilkan kartu foto disertai modal lightbox **Lihat Bukti** dan deskripsi lengkap.
- **Contact Form API (`ContactDialog` + `/api/contact`)** — Mengirim pesan langsung melalui API route Next.js dengan dukungan **Web3Forms** (opsional melalui `WEB3FORMS_ACCESS_KEY`) atau fallback ke **FormSubmit**.
- **Aksesibilitas Motion** — Dibungkus `MotionConfig reducedMotion="user"` melalui `MotionProvider`.

---

## Tech Stack

| Kategori | Teknologi |
| :--- | :--- |
| Framework | Next.js `16.4.6` (App Router & Turbopack), React `19.3.1` |
| Bahasa | TypeScript `^5` |
| Styling & UI | Tailwind CSS `^4`, `tw-animate-css`, shadcn/ui (`@base-ui/react`), Lucide React |
| Animasi | `motion` (`motion/react`) |
| Tipografi | `Plus Jakarta Sans`, `Nunito Sans`, `Montserrat` (`next/font/google`) |
| Tooling | ESLint `^10` (`eslint-config-next`), Prettier + `prettier-plugin-tailwindcss` |

---

## Struktur Direktori

```text
.
├── app/
│   ├── api/contact/route.ts    # Endpoint POST pengiriman pesan form kontak
│   ├── globals.css             # Konfigurasi Tailwind v4 & token tema
│   ├── layout.tsx              # Root layout, Google Fonts, metadata & ThemeProvider
│   └── page.tsx                # Halaman utama yang merangkai seluruh section
├── components/
│   ├── enver/
│   │   ├── navbar.tsx                # Navigasi desktop & mobile Sheet drawer
│   │   ├── diagonal-bg-collage.tsx   # Background kolase foto 3D interaktif
│   │   ├── hero-section.tsx          # Hero section & panggung potret 3D
│   │   ├── about-section.tsx         # About carousel, pendidikan, skills & organisasi
│   │   ├── projects-section.tsx      # Section project dengan filter & dialog detail
│   │   ├── achievements-section.tsx  # Section pencapaian
│   │   ├── orbital-fan-deck.tsx      # Komponen generik dek kartu orbital melengkung
│   │   ├── media-orbital-deck.tsx    # Komponen dek orbital bersama + lightbox bukti
│   │   ├── cta-footer.tsx            # CTA kolaborasi, daftar kanal kontak & footer
│   │   └── contact-dialog.tsx        # Modal form kirim pesan langsung
│   ├── motion/
│   │   ├── section-reveal.tsx        # MotionProvider & wrapper scroll-reveal section
│   │   └── reveal-3d.tsx             # Reveal3D, Stagger3DGrid, Stagger3DItem & Tilt3D
│   ├── ui/                           # Komponen UI shadcn/ui
│   └── theme-provider.tsx            # Provider tema berbasis next-themes
├── lib/
│   ├── portfolio-data.ts       # Sumber data tunggal: skills, projects, pencapaian, organisasi, pendidikan & kontak
│   └── utils.ts                # Utilitas penggabungan class (cn)
├── public/
│   ├── about/                  # Foto carousel bagian About
│   ├── assets/                 # Aset visual/ikon dekoratif
│   ├── legacy-assets/          # Foto sertifikat pencapaian, dokumentasi organisasi & aset potret
│   └── logos/                  # Logo teknologi, soft skills & kanal kontak
├── legacy/                     # Arsip versi statis HTML/CSS/JS sebelum migrasi ke Next.js
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Menjalankan Secara Lokal

### 1. Instalasi Dependensi

```bash
npm install
```

### 2. Konfigurasi Environment (Opsional)

Untuk mengirim pesan dari modal kontak menggunakan **Web3Forms**, buat file `.env.local` di root proyek dan isi access key Anda:

```env
WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

> Jika `WEB3FORMS_ACCESS_KEY` tidak diatur, endpoint `POST /api/contact` akan meneruskan permintaan ke FormSubmit.

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## Script Tersedia

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan development server Next.js |
| `npm run build` | Membangun aplikasi untuk produksi (`next build`) |
| `npm run start` | Menjalankan hasil build produksi (`next start`) |
| `npm run typecheck` | Memeriksa tipe TypeScript (`tsc --noEmit`) |
| `npm run lint` | Memeriksa aturan ESLint (`eslint`) |
| `npm run format` | Memformat kode `.ts` / `.tsx` dengan Prettier |

---

## Mengelola Konten Portofolio

Seluruh data portofolio disimpan terpusat di [`lib/portfolio-data.ts`](lib/portfolio-data.ts):

- **`TECHNICAL_SKILLS` / `NON_TECHNICAL_SKILLS`** — daftar keahlian dan path logo di `public/logos/`.
- **`PROJECTS`** — daftar project (`number`, `title`, `category`, `categoryLabel`, `description`, `tags`).
- **`ACHIEVEMENTS` & `ORGANIZATIONS`** — daftar pencapaian dan pengalaman organisasi beserta gambar bukti di `public/legacy-assets/`.
- **`EDUCATION` & `CONTACT_CHANNELS`** — riwayat pendidikan dan tautan media kontak.
