export type ProjectCategory = "all" | "vision" | "software" | "uiux"

export interface ProjectItem {
  number: string
  title: string
  category: Exclude<ProjectCategory, "all">
  categoryLabel: string
  description: string
  tags: string[]
  featured?: boolean
}

export interface AchievementItem {
  number: string
  title: string
  description: string
  tag: string
  imageSrc: string
  imageAlt: string
}

export interface OrganizationItem {
  number: string
  title: string
  description: string
  tag: string
  imageSrc: string
  imageAlt: string
}

export interface SkillItem {
  name: string
  category: string
  badge: string
  accent: string
  logoSrc?: string
}

export interface EducationItem {
  period: string
  institution: string
  detail: string
  subdetail?: string
}

export const TECHNICAL_SKILLS: SkillItem[] = [
  { name: "HTML", category: "Web Development", badge: "HT", accent: "from-[#e34f26] to-[#f06529]", logoSrc: "/logos/html.png" },
  { name: "CSS", category: "Web Styling", badge: "CS", accent: "from-[#264de4] to-[#2965f1]", logoSrc: "/logos/css.png" },
  { name: "Tailwind CSS", category: "CSS Framework", badge: "TW", accent: "from-[#06b6d4] to-[#38bdf8]", logoSrc: "/logos/tailwind.png" },
  { name: "JavaScript", category: "Programming", badge: "JS", accent: "from-[#f7df1e] to-[#eab308]", logoSrc: "/logos/javascript.png" },
  { name: "Java", category: "Programming", badge: "JV", accent: "from-[#f89820] to-[#5382a1]", logoSrc: "/logos/java.png" },
  { name: "JavaFX", category: "Desktop Application", badge: "FX", accent: "from-[#0b5ed7] to-[#3b82f6]", logoSrc: "/logos/java.png" },
  { name: "Python", category: "Programming & Data", badge: "PY", accent: "from-[#3776ab] to-[#ffd43b]", logoSrc: "/logos/python.png" },
  { name: "SQL / PostgreSQL", category: "Database", badge: "DB", accent: "from-[#00618a] to-[#0ea5e9]", logoSrc: "/logos/postgresql.png" },
  { name: "OpenCV", category: "Computer Vision", badge: "CV", accent: "from-[#5c3ee8] to-[#5454d4]", logoSrc: "/logos/opencv.jpg" },
  { name: "MediaPipe", category: "Computer Vision", badge: "MP", accent: "from-[#00897b] to-[#14b8a6]", logoSrc: "/logos/mediapipe.svg" },
  { name: "Figma", category: "UI/UX Design", badge: "FG", accent: "from-[#a259ff] to-[#f24e1e]", logoSrc: "/logos/figma.png" },
  { name: "Canva", category: "Visual Design", badge: "CN", accent: "from-[#00c4cc] to-[#06b6d4]", logoSrc: "/logos/canva.jpg" },
  { name: "Claude AI", category: "AI Productivity", badge: "AI", accent: "from-[#d97757] to-[#f59e0b]", logoSrc: "/logos/claude.jpg" },
  { name: "Microsoft Office", category: "Productivity", badge: "OF", accent: "from-[#d83b01] to-[#ea3e23]", logoSrc: "/logos/office.jpg" },
]

export const NON_TECHNICAL_SKILLS: SkillItem[] = [
  { name: "Communication", category: "Komunikasi efektif", badge: "CM", accent: "from-[#5454d4] to-[#fba81c]", logoSrc: "/logos/soft-communication.svg" },
  { name: "Teamwork", category: "Kolaborasi tim", badge: "TW", accent: "from-[#06b6d4] to-[#10b981]", logoSrc: "/logos/soft-teamwork.svg" },
  { name: "Leadership", category: "Kepemimpinan", badge: "LD", accent: "from-[#fba81c] to-[#f04037]", logoSrc: "/logos/soft-leadership.svg" },
  { name: "Time Management", category: "Manajemen waktu", badge: "TM", accent: "from-[#5454d4] to-[#10b981]", logoSrc: "/logos/soft-time.svg" },
]

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "On The Go Visual Tracking",
    category: "uiux",
    categoryLabel: "UI/UX Design",
    description:
      "Project perancangan antarmuka pengguna (UI/UX) dan sistem pelacakan visual (visual tracking) yang dirancang untuk kompetisi UI/UX Nasional The Ace UNDIP.",
    tags: ["UI/UX Design", "Figma", "Visual Tracking", "The Ace UNDIP"],
    featured: true,
  },
  {
    number: "02",
    title: "RestoMate",
    category: "software",
    categoryLabel: "Desktop App",
    description:
      "Sistem aplikasi pencatatan transaksi dan kasir bagi rumah makan yang dikembangkan menggunakan JavaFX dan SQL untuk mempermudah operasional pemesanan serta rekap data.",
    tags: ["Java", "JavaFX", "SQL / MySQL", "Database"],
  },
  {
    number: "03",
    title: "Smart Task Organizer",
    category: "software",
    categoryLabel: "Productivity",
    description:
      "Sistem manajemen penjadwalan dan produktivitas yang dirancang untuk membantu mahasiswa mengatur tugas, deadline, dan aktivitas harian berbasis Python dan database.",
    tags: ["Python", "Database", "Productivity", "Scheduling"],
  },
  {
    number: "04",
    title: "Foto Kita Blur",
    category: "vision",
    categoryLabel: "Computer Vision",
    description:
      "Eksperimen interaksi berbasis visi komputer menggunakan Python, OpenCV, dan MediaPipe untuk pengenalan gestur tangan serta manipulasi efek visual secara real-time.",
    tags: ["Python", "OpenCV", "MediaPipe", "Gesture Control"],
  },
  {
    number: "05",
    title: "Drowsiness Detector",
    category: "vision",
    categoryLabel: "AI & Vision",
    description:
      "Sistem keselamatan berkendara berbasis computer vision untuk mendeteksi tanda-tanda kantuk melalui analisis kedipan mata dan posisi kepala pengemudi secara langsung.",
    tags: ["Python", "OpenCV", "Facial Landmarks", "Safety Tech"],
  },
  {
    number: "06",
    title: "Hand Gesture Frame",
    category: "vision",
    categoryLabel: "Computer Vision",
    description:
      "Eksperimen computer vision untuk mendeteksi gestur dan posisi jari secara presisi guna membentuk bingkai interaktif berwarna pada layar feed kamera secara interaktif.",
    tags: ["Python", "OpenCV", "MediaPipe", "Hand Tracking"],
  },
  {
    number: "07",
    title: "TemuSkil",
    category: "uiux",
    categoryLabel: "UI/UX Design",
    description:
      "Design Antarmuka yang berfungsi untuk menghubungkan antar penyedia jasa dan pengguna jasa melalui aplikasi yang dibuat untuk kompetisi UI/UX Nasional IFest UNTAD.",
    tags: ["UI/UX Design", "Figma", "Marketplace", "IFest UNTAD"],
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: "01",
    title: "Harapan 1 KSM Beregu Sains Terpadu",
    description:
      "Meraih Harapan 1 dalam KSM Beregu Sains Terpadu tingkat kabupaten/kota.",
    tag: "Regu BIBS Two — KSM Beregu",
    imageSrc: "/legacy-assets/achievement-ksm-beregu-1.png",
    imageAlt: "Regu BIBS Two - Harapan 1 KSM Beregu Sains Terpadu 2024",
  },
  {
    number: "02",
    title: "Juara 1 Liga Santri 2023 — Sepak Takraw",
    description:
      "Meraih juara 1 pada Liga Santri 2023 cabang olahraga sepak takraw.",
    tag: "Tim Sepak Takraw PPTQ Baiturrahim",
    imageSrc: "/legacy-assets/achievement-takraw-1.jpg",
    imageAlt: "Tim Sepak Takraw PPTQ Baiturrahim - Juara 1 Liga Santri 2023",
  },
  {
    number: "03",
    title: "Peserta MHQ Nasional — STIBA Ar-Rayyah",
    description:
      "Berpartisipasi sebagai peserta dalam MHQ tingkat nasional yang dilaksanakan oleh STIBA Ar-Rayyah.",
    tag: "MHQ 10 Juz — Ar Raayah Fest 2025",
    imageSrc: "/legacy-assets/achievement-mhq-nasional-1.jpeg",
    imageAlt: "Sertifikat Peserta Lomba MHQ 10 Juz - Ar Raayah Fest 2025 STIBA Ar-Rayyah Sukabumi",
  },
  {
    number: "04",
    title: "Peserta Lomba UI/UX Nasional — The Ace UNDIP",
    description:
      'Berpartisipasi dalam kompetisi UI/UX tingkat nasional The Ace UNDIP dengan merancang aplikasi "On The Go Visual Tracking" (OVT).',
    tag: "Rancangan UI/UX OVT — The Ace UNDIP",
    imageSrc: "/legacy-assets/achievement-uiux-theace-1.png",
    imageAlt: "Rancangan UI/UX aplikasi On The Go Visual Tracking (OVT) - Lomba UI/UX Nasional The Ace UNDIP",
  },
  {
    number: "05",
    title: "Peserta IFest UNTAD 2026",
    description:
      "Berpartisipasi dalam kompetisi UI/UX tingkat nasional IFest UNTAD 2026.",
    tag: "UI/UX Nasional IFest UNTAD",
    imageSrc: "/legacy-assets/achievement-uiux-ifest.png",
    imageAlt: "Lomba UI/UX Nasional IFest UNTAD",
  },
  {
    number: "06",
    title: "Hafalan Al-Qur'an 30 Juz",
    description:
      "Menyelesaikan hafalan dan meraih Syahadah Tahfidz Al-Qur'an 30 Juz.",
    tag: "Syahadah Tahfidz Al-Qur'an 30 Juz",
    imageSrc: "/legacy-assets/achievement-hafalan-quran-1.jpg",
    imageAlt: "Syahadah Tahfidz Al-Qur'an 30 Juz - Pondok Pesantren Tahfidzul Qur'an Baiturrahim Kolaka",
  },
  {
    number: "07",
    title: "Lolos SNBP 2025 — Unhas",
    description:
      "Diterima sebagai mahasiswa Program Studi S1 Sistem Informasi Universitas Hasanuddin.",
    tag: "Lulus SNBP 2025 — SI Unhas",
    imageSrc: "/legacy-assets/achievement-snbp-1.jpg",
    imageAlt: "Lulus Seleksi SNBP 2025 - Universitas Hasanuddin Sistem Informasi",
  },
  {
    number: "08",
    title: "Finalis Hifdzil 10 Juz MTQM Unhas",
    description:
      "Menjadi finalis dalam kompetisi MTQM Universitas Hasanuddin 2026.",
    tag: "Finalis Hifdzil 10 Juz MTQM",
    imageSrc: "/legacy-assets/achievement-mtqm-1.jpg",
    imageAlt: "Sertifikat Finalis Hifdzil 10 Juz MTQM Unhas 2026",
  },
  {
    number: "09",
    title: "Peserta Terbaik SAINS Unhas",
    description:
      "Menjadi salah satu peserta terbaik dalam kegiatan Studi Al-Qur'an Intensif (SAINS) Unhas.",
    tag: "Peserta Terbaik SAINS Unhas",
    imageSrc: "/legacy-assets/achievement-peserta-terbaik-sains-1.jpg",
    imageAlt: "Sertifikat Peserta Terbaik Studi Al-Quran Intensif SAINS Unhas",
  },
  {
    number: "10",
    title: "Lulusan Akademik Terbaik II",
    description:
      "Meraih Juara Umum Terbaik II pada jenjang Madrasah Aliyah Baiturrahim Kolaka.",
    tag: "Juara Umum Terbaik II — MA",
    imageSrc: "/legacy-assets/achievement-lulusan-terbaik-1.jpg",
    imageAlt: "Sertifikat Juara Umum Terbaik II - Madrasah Aliyah Baiturrahim Kolaka",
  },
]

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    number: "01",
    title: "Ketua OSIS — MA Baiturrahim",
    description:
      "Menjabat sebagai Ketua OSIS periode 2024–2025 dan berpengalaman dalam kepemimpinan siswa, manajemen tim, serta koordinasi berbagai kegiatan sekolah.",
    tag: "Periode 2024–2025 • Ketua OSIS",
    imageSrc: "/legacy-assets/achievement-ketua-osis-1.jpg",
    imageAlt: "Sertifikat Ketua OSIS Madrasah Aliyah Baiturrahim Kolaka 2024-2025",
  },
  {
    number: "02",
    title: "Pengurus UKM LDK MPM Unhas",
    description:
      "Pengurus UKM LDK MPM Unhas periode 2026–2027. Berpengalaman sebagai Koordinator Publikasi & Dokumentasi Gema Ramadhan Kampus, Panitia Asistensi Umum SAINS, Ramah Tamah, dan PKKMB Unhas 2026.",
    tag: "Periode 2026–2027 • Pengurus UKM",
    imageSrc: "/legacy-assets/org-ldk-mpm-1.png",
    imageAlt: "Dokumentasi UKM LDK MPM Unhas",
  },
  {
    number: "03",
    title: "Tim SAINS Unhas — Asisten / Mentor",
    description:
      "Berperan sebagai asisten dan mentor dalam Tim SAINS Unhas, mengajarkan ilmu Tajwid sebagai bagian integral dari mata kuliah Pendidikan Agama Islam bagi mahasiswa baru.",
    tag: "Asisten / Mentor • Tim SAINS",
    imageSrc: "/legacy-assets/org-tim-sains-1.png",
    imageAlt: "Dokumentasi Tim SAINS Unhas - PKKMB Unhas 2026",
  },
]

export const EDUCATION: EducationItem[] = [
  {
    period: "2025 — Sekarang",
    institution: "Universitas Hasanuddin",
    detail: "S1 Sistem Informasi",
  },
  {
    period: "2022 — 2025",
    institution: "Madrasah Aliyah Baiturrahim Kolaka",
    detail: "Pendidikan Menengah Atas",
    subdetail: "Jurusan IPA",
  },
  {
    period: "2019 — 2022",
    institution: "Madrasah Tsanawiyah Baiturrahim Kolaka",
    detail: "Sambil mondok menghafal Al-Qur'an",
  },
]

export const CONTACT_CHANNELS = [
  {
    id: "whatsapp",
    label: "WHATSAPP",
    value: "082396292960",
    href: "https://wa.me/6282396292960",
    logoSrc: "/logos/whatsapp.png",
    external: true,
  },
  {
    id: "email",
    label: "EMAIL",
    value: "tifliachmad@gmail.com",
    href: "mailto:tifliachmad@gmail.com",
    logoSrc: "/logos/email.png",
    external: false,
  },
  {
    id: "github",
    label: "GITHUB",
    value: "achmadtifli-web",
    href: "https://github.com/achmadtifli-web",
    logoSrc: "/logos/github.png",
    external: true,
  },
  {
    id: "instagram",
    label: "INSTAGRAM",
    value: "@achmadtifli",
    href: "https://www.instagram.com/achmadtifli",
    logoSrc: "/logos/instagram.png",
    external: true,
  },
  {
    id: "tiktok",
    label: "TIKTOK",
    value: "@tifliiiiii",
    href: "https://www.tiktok.com/@lailatulcoder_?_r=1&_t=ZS-99ERihqQ9I4",
    logoSrc: "/logos/tiktok.jpg",
    external: true,
  },
] as const
